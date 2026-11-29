import { TicketRepository } from "./repositories/ticket-repository";
import { TicketService } from "./services/ticket-service";
import { sampleTickets } from "./data/sample-tickets";

const repository = new TicketRepository();
sampleTickets.forEach((ticket) => repository.add(ticket));

const service = new TicketService(repository);
const ticketId = "t-1";

console.log("Vorher (Status):", repository.findById(ticketId)?.status);
service.moveToNextStatus(ticketId);
console.log("Nach 1. Aufruf:", repository.findById(ticketId)?.status);
service.moveToNextStatus(ticketId);
console.log("Nach 2. Aufruf:", repository.findById(ticketId)?.status);
service.moveToNextStatus(ticketId);
console.log("Nach 3. Aufruf:", repository.findById(ticketId)?.status);
