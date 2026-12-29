import FTB from "./ftb.js";

export default class GUI
{
    static isDisplayingCreateForm = false;
    static isDisplayingUpdateForm = false;

    static init()
    {
        document.body.innerHTML += '<nav id="nav"></nav>';
        document.body.innerHTML += '<form id="form"></form>';
    }

    static dispayNav()
    {
        document.getElementById("nav").innerHTML = "";

        document.getElementById("nav").innerHTML += '<button id="create-form-toggle" type="button">Create New</button>';
        document.getElementById("nav").innerHTML += '<button id="update-form-toggle" type="button">Update One</button>';
        document.getElementById("nav").innerHTML += '<button id="delete" type="button">Delete One</button>';

        document.getElementById("create-form-toggle").addEventListener("click", GUI.toggleCreateForm);
        document.getElementById("update-form-toggle").addEventListener("click", GUI.toggleUpdateForm);
    }

    static toggleCreateForm()
    {
        document.getElementById("form").innerHTML = "";

        GUI.isDisplayingUpdateForm = false;
        GUI.isDisplayingCreateForm = !GUI.isDisplayingCreateForm;

        if (!GUI.isDisplayingCreateForm) return;

        document.getElementById("form").innerHTML += '<div class="form-group">';
        document.getElementById("form").innerHTML += '<h1>Create Form</h1>';
        document.getElementById("form").innerHTML += '</div>';


        document.getElementById("form").innerHTML += '<div class="form-group">';
        document.getElementById("form").innerHTML += '<label id="first-name-label" for="first-name">First Name</label>';
        document.getElementById("form").innerHTML += '<input id="first-name" type="text" />';
        document.getElementById("form").innerHTML += '</div>';

        document.getElementById("form").innerHTML += '<div class="form-group">';
        document.getElementById("form").innerHTML += '<label id="last-name-label" for="last-name-input">Last Name</label>';
        document.getElementById("form").innerHTML += '<input id="last-name" type="text" />';
        document.getElementById("form").innerHTML += '</div>';

        document.getElementById("form").innerHTML += '<div class="form-group">';
        document.getElementById("form").innerHTML += '<label id="gender-label" for="gender">Gender</label>';
        document.getElementById("form").innerHTML += '<input class="gender" id="male" name="gender" type="radio" value="male" />';
        document.getElementById("form").innerHTML += '<label id="male" for="male">Male</label>';
        document.getElementById("form").innerHTML += '<input class="gender" id="female" name="gender" type="radio" value="female" />';
        document.getElementById("form").innerHTML += '<label id="female" for="female">Female</label>';
        document.getElementById("form").innerHTML += '</div>';

        document.getElementById("form").innerHTML += '<div class="form-group">';
        document.getElementById("form").innerHTML += '<button id="create-form-submit" type="button">Submit</button>';
        document.getElementById("form").innerHTML += '</div>';

        document.getElementById("create-form-submit").addEventListener("click", FTB.createOne);
    }

    static toggleUpdateForm()
    {
        document.getElementById("form").innerHTML = "";

        GUI.isDisplayingCreateForm = false;
        GUI.isDisplayingUpdateForm = !GUI.isDisplayingUpdateForm;

        if (!GUI.isDisplayingUpdateForm) return;

        document.getElementById("form").innerHTML += '<div class="form-group">';
        document.getElementById("form").innerHTML += '<h1>Update Form</h1>';
        document.getElementById("form").innerHTML += '</div>';

        document.getElementById("form").innerHTML += '<div class="form-group">';
        document.getElementById("form").innerHTML += '<label id="human-label" for="humans">Human</label>';

        var tmp = '<select id="humans" name="humans">';
        for (var h of FTB.humans)
        {
            tmp += `<option value="${h.id}">`;
            tmp += h.firstName + " " + h.lastName;
            tmp += "</option>";
        }
        document.getElementById("form").innerHTML += tmp + "</select>";

        document.getElementById("form").innerHTML += "</div>";

        document.getElementById("form").innerHTML += '<div class="form-group">';
        document.getElementById("form").innerHTML += '<label id="first-name-label" for="first-name">First Name</label>';
        document.getElementById("form").innerHTML += '<input id="first-name" type="text" />';
        document.getElementById("form").innerHTML += "</div>";

        document.getElementById("form").innerHTML += '<div class="form-group">';
        document.getElementById("form").innerHTML += '<label id="last-name-label" for="last-name-input">Last Name</label>';
        document.getElementById("form").innerHTML += '<input id="last-name" type="text" />';
        document.getElementById("form").innerHTML += '</div>';

        document.getElementById("form").innerHTML += '<div class="form-group">';
        document.getElementById("form").innerHTML += '<label id="gender-label" for="gender">Gender</label>';
        document.getElementById("form").innerHTML += '<input class="gender" id="male" name="gender" type="radio" value="male" />';
        document.getElementById("form").innerHTML += '<label id="male" for="male">Male</label>';
        document.getElementById("form").innerHTML += '<input class="gender" id="female" name="gender" type="radio" value="female" />';
        document.getElementById("form").innerHTML += '<label id="female" for="female">Female</label>';
        document.getElementById("form").innerHTML += "</div>";

        document.getElementById("form").innerHTML += '<div class="form-group">';
        document.getElementById("form").innerHTML += '<button id="update-form-submit" type="button">Submit</button>';
        document.getElementById("form").innerHTML += "</div>";

        document.getElementById("update-form-submit").addEventListener("click", FTB.updateOne);
    }
}