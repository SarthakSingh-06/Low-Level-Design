import { Invoice } from "./Invoice";

const inv = new Invoice("Sarthak", 1000, 2500, 7000);

inv.print();
inv.saveToDB();
