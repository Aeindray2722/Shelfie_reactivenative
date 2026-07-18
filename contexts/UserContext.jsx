import { createContext, useEffect, useState } from "react"
import { client, account } from "../lib/appwrite"
import { ID } from "react-native-appwrite"

export const UserContext = createContext()

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authChecked, setAuthChecked] = useState(false)

  async function login(email, password) {
    try {
      const session = await account.createEmailPasswordSession(email, password)
      if (session?.$id) {
        client.setSession(session.$id)
      }
      const response = await account.get()
      setUser(response)

    } catch (error) {
      const message = error?.message ?? String(error)
      throw new Error(message)
    }
  }

  async function register(email, password) {
    try {
      await account.create(ID.unique(), email, password)
      await login(email, password)
    } catch (error) {
      throw Error(error.message)
    }
  }

  async function logout() {
    await account.deleteSession("current")
    client.setSession("")
    setUser(null)
  }

  async function getInitialUserValue() {
    try {
      const res = await account.get()
      setUser(res)
    } catch (error) {
      setUser(null)
    } finally {
      setAuthChecked(true)
    }
  } 

  useEffect(() => {
    getInitialUserValue()
  }, [])

  return (
    <UserContext.Provider value={{ 
      user, login, logout, register, authChecked
    }}>
      {children}
    </UserContext.Provider>
  );
}

// Wrap the UserProvider component around the root layout stack