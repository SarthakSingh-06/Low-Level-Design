# What is Low Level Design (LLD)?

It is the planning before you write code. It is the code before you write code.

**Example:** Building a movie ticket booking application.

Things you should decide first are:

1. What classes should exist? - User, Payment, Ticket
2. What each class knows? - The data related to it, such as name, description, ticket price, venue, etc. 
3. What each class can do? - Its methods like book(), pay(), cancel()
4. How the classes are connected? - Basically, the relationship between them: one-to-many, many-to-one, or one-to-one.

**Example:**
- A show has many seats.
- A user can make multiple bookings.

**Another example:** Building a house. First, you prepare a blueprint, then you lay the foundation.

## Why do we need LLD?

We require LLD because of the following features which a good LLD implementation must have to make your code:

1. **Readability:** New developers can easily understand the code.
2. **Extensible:** Add new features without breaking the old ones.
3. **Maintainable**
4. **Testable**
5. **Reusable**

## High-level design (HLD) v/s Low-Level Design (LLD).

- **HLD** - The big picture of the whole system
- **LLD** - The small details of one part of that system.

You can think of HLD as a city map, which shows which buildings exist and which roads connect them, and LLD as the blueprint of those buildings.

# HLD and LLD comparison

| Aspect | HLD (High-Level Design) | LLD (Low-Level Design) |
| --- | --- | --- |
| Question it answers | Actually what are the big parts and how do they talk? | How is the code inside one part written? |
| Talks about | Servers, databases, caches, load balancers, APIs between services | Classes, interfaces, methods, objects, design patterns |
| Focus | Scale, speed, availability (millions of users) | Clean code, easy to change and extend |
| Output | Architecture, diagram (boxes, and an arrow) | Class diagram + actual code |
| Do you write code? | No. You draw a diagram and explain. | Yes, you write classes in some programming language. |
| Who usually does it? | Senior engineers and architects | Every developer |
| Example words | Sharding, replication, CDN, Kafka, microservices | SOLID, strategy pattern, singleton, interface |

---

# HLD & LLD view for a movie ticket booking application

- **The HLD View:**
  1. **User service:** Login, Profile detail
  2. **Movie service:** Available movies, Theaters, Timings
  3. **Booking service:** Picking seats, holding seats, confirm or cancel seats
  4. **Payment service:** Talks to payment gateway or bank.
  5. **Notification service:** Sends emails, SMS, and WhatsApp tickets.
