export default class Human
{
    id;
    firstName;
    lastName;
    gender;


    constructor(firstName, lastName, gender)
    {
        this.id = String.fromCharCode(65 + Math.floor(Math.random() * 26)) + Date.now();


        this.firstName = firstName;
        this.lastName = lastName;
        this.gender = gender;
    }
}