import 'react-native-url-polyfill/auto';
import { Client, Account, Avatars, Databases } from 'react-native-appwrite';

export const client = new Client()
  .setEndpoint('https://fra.cloud.appwrite.io/v1')
  .setProject('6a56f6730038a1c304c1')
  .setPlatform('dev.itvision.shelfie');


export const account = new Account(client)
export const avatars = new Avatars(client)
export const databases = new Databases(client)