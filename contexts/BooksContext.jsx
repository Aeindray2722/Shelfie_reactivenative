import { createContext, useEffect, useState } from "react"
import { databases, client } from "../lib/appwrite"
import { ID, Permission, Query, Role } from "react-native-appwrite"
import { useUser } from "../hooks/useUser"

const DATABASE_ID = "6a59b3b3000965d747db"
const COLLECTION_ID = "books"

export const BooksContext = createContext()

export function BooksProvider({children}) {
  const [books, setBooks] = useState([])
  const { user } = useUser()

  async function fetchBooks() {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID, 
        COLLECTION_ID,
        [
          Query.equal('userId', user.$id)
        ]
      )

      setBooks(response.documents)
      console.log(response.documents)
    } catch (error) {
      console.error(error.message)
    }
  }

  async function fetchBookById(id) {
    try {
      const response = await databases.getDocument(
        DATABASE_ID,
        COLLECTION_ID,
        id
      )

      return response
    } catch (error) {
      console.log(error.message)
    }
  }

  async function createBook(data) {
    try {
      await databases.createDocument(
        DATABASE_ID,
        COLLECTION_ID,
        ID.unique(),
        {...data, userId: user.$id},
        [
          Permission.read(Role.user(user.$id)),
          Permission.update(Role.user(user.$id)),
          Permission.delete(Role.user(user.$id)),
        ]
      )
    } catch (error) {
      console.log(error.message)
    }
  }

async function deleteBook(id){

  try{

    await databases.deleteDocument(
      DATABASE_ID,
      COLLECTION_ID,
      id
    )

    await fetchBooks()

    return true

  }catch(error){

    console.log(error.message)
    return false

  }

}

  useEffect(() => {

    let unsubscribe // variable to hold the unsubscribe function
    const channel = `databases.${DATABASE_ID}.collections.${COLLECTION_ID}.documents`

    if (user) {
      fetchBooks()

      unsubscribe = client.subscribe(channel, (response) => {
        const { payload, events } = response //event is created, updated, deleted , payload is the document data
        console.log(events)

        if (events[0].includes("create")) {
  setBooks((prevBooks) => {

    const exists = prevBooks.some(
      book => book.$id === payload.$id
    )

    if (exists) {
      return prevBooks
    }

    return [...prevBooks, payload]
  })
}//prevbooks is the previous state of books, payload is the new book that was created

 if (
  events.some(event => event.includes(".delete"))
) {
  setBooks(prevBooks =>
    prevBooks.filter(
      book => book.$id !== payload.$id
    )
  )
}
      })

    } else {
      setBooks([])
    }

    return () => {
      if (unsubscribe) unsubscribe() //unsubscribe from the channel when the component unmounts or user changes
    }

  }, [user])


  return (
    <BooksContext.Provider 
      value={{ books, fetchBooks, fetchBookById, createBook, deleteBook }}
    >
      {children}
    </BooksContext.Provider>
  )
}