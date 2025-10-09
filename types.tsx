/**
 * @file This file contains the type definitions for the User entity.
 * @module types/user
 */

/**
 * @typedef {Object} User
 * @property {string} id - The unique identifier for the user.
 * @property {string} email - The email address of the user.
 * @property {string} password - The hashed password of the user.
 * @property {boolean} emailVerified - Indicates whether the user's email address has been verified.
 * @property {string} name - The name of the user.
 * @property {string} image - The URL of the user's profile image.
 * @property {Date} createdAt - The date and time when the user was created.
 * @property {Date} updatedAt - The date and time when the user was last updated.
 */
export interface User {
  id: string;
  email: string;
  password: string;
  emailVerified: boolean;
  name: string;
  image: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * @typedef {Object} SocialProvider
 * @property {string} id - The unique identifier for the social provider.
 * @property {string} name - The name of the social provider (e.g., 'google', 'github', 'linkedin').
 * @property {string} email - The email address associated with the social provider.
 * @property {string} image - The URL of the profile image associated with the social provider.
 */
export interface SocialProvider {
  id: string;
  name: string;
  email: string;
  image: string;
}