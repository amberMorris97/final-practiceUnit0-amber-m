/** Create a repo with example code for how you would use the skills you have learned from Unit 0 in your application. The code in your repo should:
 * 
 * Include commented pseudocode to break down the logic for what you are trying to accomplish with each example.
 * Use console logs to test your outputs and ensure your code works as expected.
 * Follow all of the syntax rules and conventions you have learned about in Unit 0.
 * Include comments to identify  where the skill from each module is represented in the code. You'll have comments to explain 6 total skills:
 *      Values, Data Types, and Operations
 *      Stringing Characters Together
 *      Control Structures and Logic 
 *      Building Arrays
 *      Using Arrays
 *      Working With Loops
 * */

/** Feature: Displaying followers */ 

/** Skill: Building Arrays
 * In my application, data containing the list of followers might be stored inside an array
 */
let followersList = [{ username: "user1" }, { username: "user2" }, { username: "user3" }];

/** Skill: Working with Loops
 * Followers array could be of n length, so I might use a for loop to iterate through it to display each user
*/
for (let i = 0; i < followersList.length; i++) {
    console.log(followersList[i]);
}

/** Feature: User Authentication 
 * In my application, users will have to be authenticated to unlock full functionality.
*/

/** Skill: Control Structures & Logic 
 * If a user is not authenticated, they can't access certain pages, such as the explore page or liked songs page.
*/
let user1 = {
    username: 'user1',
    email: 'user1@gmail.com',
    isAuthenticated: false
};

// if they are authenticated, let the page load
if (user1.isAuthenticated) {
    console.log('Access granted');
} else {
    // if they are not authenticated, page does not load
    console.log('Access denied');
}

/** Feature: Error handling
 * Error handling will be an important part of building the user experience.
 */

/** Skill: Stringing Characters Together
 * I can what we learned about strings to create clear error messages to display to the user.
 */
const readline = require('readline-sync');

const isValidPassword = (password) => {
  // declare isValid variable
  let isValid = false;

  // validate password length
  if (password.length < 8) return false;

  // validate password contains a number
  for (let i = 0; i < password.length; i++) {
    if (password[i] >= '0' && password[i] <= '9') isValid = true;
  }

  // return results 
  return isValid;
}

const isValidUserName = (userName, password) => {
    // validate username length and that it doesn't match the password
    if (userName.length > 5 && userName !== password) return true;

    // otherwise return false
    return false;
}

let userNameErrorMessage = '';
let passwordErrorMessage = '';
let finalMessage = '';
let isValid = false;

do {
    // Prompt user for username
    let userName = readline.question('Please enter a username that is at least 6 characters: ');
    console.log(userName);

    // Prompt user for password
    let password = readline.question('Please enter a password that is at least 8 characters and contains a number: ');
    console.log(password);

    // Check input validity
    if (!isValidUserName(userName, password)) userNameErrorMessage = 'Invalid Username.';
    if (!isValidPassword(password)) passwordErrorMessage = 'Invalid Password';

    // Concat error messages 
    finalMessage = userNameErrorMessage.concat(' ').concat(passwordErrorMessage);
    console.log(finalMessage);

    // Reset error messages
    finalMessage = '';

    // If both inputs are correct, display a message letting the user know they were successful 
    if (isValidUserName(userName, password) && isValidPassword(password)) {
        isValid = true;
        console.log(`Username: ${userName} and Password: ${password} submitted successfully.`);
    }


} while (!isValid);

/** Feature: Following users
 * In my application, users can follow other users
 */

/** Skill: Using arrays 
 * Since follower data is stored in arrays, I need to know how to add and remove users when they hit the follow or unfollow button
*/
let user2 = { userName: 'annie' };

const follow = (user) => {
    // add new user to follow list
    followersList.push(user);

    return followersList;
};

const unfollow = (user) => {
    // find the index of the user to remove 
    let followerIndex = followersList.findIndex(i => i.userName === user.userName);
    
    // update the array to take out the user to unfollow
    followersList.splice(followerIndex, 1);

    // return updated followers list 
    return followersList;
}

console.log(follow(user2));
console.log(unfollow(user2));

/** Feature: Music recommendation service */

/** Skill: Values, Data Types, and Operations 
 * Data for the music recommendation service will be held in tons of variables with varying data types.
*/

// This is an example of some data parameters inside variables that could be used in a recommendation algorithm 
let userName = 'user1';
let age = 23;
let favoriteArtist = 'Doechii';
let favoriteGenre = 'Hip-Hop';
let following = [{ username: 'user2' }, { username: 'artist1 '}];

// In case there is age-restricted content, i.e. a song with explicit lyrics, we can use the age variable in an operation to determine the users age 
if (age - 18 < 0) console.log('Content is restricted.');

// We can do another operation with the strings to display details about the user on their profile 
console.log("Welcome to " + userName + "\'s profile! Their favorite artist is " + favoriteArtist + " and their favorite genre is " + favoriteGenre);

 




