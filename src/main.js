import FTB from "./ftb.js";
import GUI from "./gui.js";
import Human from "./human.js";

export default class Main
{
    static main()
    {
        FTB.humans.push(new Human("John", "Doe", "male"));
        FTB.humans.push(new Human("Jane", "Doe", "female"));
        GUI.init();
        GUI.dispayNav();
    }
}