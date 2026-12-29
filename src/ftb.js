import GUI from "./gui.js";
import Human from "./human.js";

export default class FTB
{
    static humans = [];

    static createOne()
    {
        var firstName = document.querySelector("input#first-name");
        var lastName = document.querySelector("input#last-name");
        var gender = document.querySelector('input[name="gender"]:checked');

        FTB.humans.push(new Human(firstName.value, lastName.value, gender.value));

        GUI.toggleCreateForm();
    }

    static updateOne()
    {
        var id = document.querySelector('#humans');
        var firstName = document.querySelector("input#first-name");
        var lastName = document.querySelector("input#last-name");
        var gender = document.querySelector('input[name="gender"]:checked');

        for (var h of FTB.humans)
        {
            if (h.id === id.value)
            {
                h.firstName = firstName.value;
                h.lastName = lastName.value;
                h.gender = gender.value;
            }
        }

        GUI.toggleUpdateForm();
    }

    static deleteOne()
    {
        var id = document.querySelector('#humans');

        for (var [i, h] of FTB.humans.entries())
        {
            if (h.id === id.value)
            {
                FTB.humans.splice(i, 1);
            }
        }

        GUI.toggleDeleteForm();
    }

    static deleteAll()
    {
        FTB.humans = [];
        GUI.toggleWipeForm();
    }
}