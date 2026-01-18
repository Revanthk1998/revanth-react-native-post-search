# React Native Posts Search App

## Description
This is a React Native application that fetches posts from an API, displays them in a list, allows searching by title, and saves the search text using AsyncStorage.

## Features
- Fetch posts from API (dummyjson.com)
- Display posts using FlatList
- Search posts by title (case-insensitive)
- Save search text using AsyncStorage
- Restore search text on app restart
- Error handling for network failure
- Loading indicator

## API Used
https://dummyjson.com/posts

## Tech Stack
- React Native (TypeScript)
- Axios
- AsyncStorage

## How to Run
1. Install dependencies:
   npm install

2. Start Android emulator

3. Run app:
   npx react-native run-android

## Folder Structure
src/
  components/
    PostCard.tsx
  services/
    api.ts
  screens/
    HomeScreen.tsx

## Author
Revanth Kolluru
