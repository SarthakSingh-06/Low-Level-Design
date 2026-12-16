import { Player } from "./Player";
import { Team } from "./Team";

const virat = new Player("Virat");
const rohit = new Player("Rohit");

let rcb: Team | null = new Team("RCB");

rcb.addPlayer(rohit);
rcb.addPlayer(virat);

rcb.printPlayers();

rcb.disband();
rcb = null;

const india = new Team("India");
india.addPlayer(rohit);
india.addPlayer(virat);

india.printPlayers();
