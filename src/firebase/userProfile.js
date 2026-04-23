import { db, auth } from './config.js'
import { doc, getDoc, setDoc, updateDoc, collection, query, where, getDocs } from 'firebase/firestore'

function randomCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase()
}

export async function getOrCreateProfile(user) {
  const ref  = doc(db, 'users', user.uid)
  const snap = await getDoc(ref)

  if (snap.exists()) return snap.data()

  // First login: create profile + unique friend code
  let code = randomCode()
  // Ensure uniqueness (retry on collision)
  for (let i = 0; i < 5; i++) {
    const codeSnap = await getDoc(doc(db, 'friendCodes', code))
    if (!codeSnap.exists()) break
    code = randomCode()
  }

  const profile = {
    uid:         user.uid,
    displayName: user.displayName || 'Wijnliefhebber',
    email:       user.email || '',
    photoURL:    user.photoURL || '',
    friendCode:  code,
    friends:     [],
    createdAt:   new Date().toISOString(),
  }

  await setDoc(ref, profile)
  await setDoc(doc(db, 'friendCodes', code), { uid: user.uid })

  return profile
}

export async function getProfile(uid) {
  const snap = await getDoc(doc(db, 'users', uid))
  return snap.exists() ? snap.data() : null
}

export async function addFriendByCode(code) {
  const myUid     = auth.currentUser.uid
  const codeSnap  = await getDoc(doc(db, 'friendCodes', code.toUpperCase().trim()))

  if (!codeSnap.exists()) throw new Error('Vriendencode niet gevonden')

  const friendUid = codeSnap.data().uid
  if (friendUid === myUid) throw new Error('Je kunt jezelf niet toevoegen')

  const [myProfile, friendProfile] = await Promise.all([
    getProfile(myUid),
    getProfile(friendUid),
  ])

  if (!friendProfile) throw new Error('Gebruiker niet gevonden')
  if (myProfile.friends?.some(f => f.uid === friendUid)) throw new Error('Al bevriend')

  const myFriend     = { uid: friendUid, displayName: friendProfile.displayName, photoURL: friendProfile.photoURL }
  const theirFriend  = { uid: myUid,     displayName: myProfile.displayName,     photoURL: myProfile.photoURL }

  await Promise.all([
    updateDoc(doc(db, 'users', myUid),     { friends: [...(myProfile.friends     || []), myFriend]    }),
    updateDoc(doc(db, 'users', friendUid), { friends: [...(friendProfile.friends || []), theirFriend] }),
  ])

  return friendProfile
}

export async function getFriendCellar(friendUid) {
  const snap = await getDocs(collection(db, 'users', friendUid, 'cellar'))
  return snap.docs.map(d => d.data())
}

export async function getFriendReviews(friendUid) {
  const snap = await getDocs(collection(db, 'users', friendUid, 'reviews'))
  return snap.docs.map(d => d.data())
}
