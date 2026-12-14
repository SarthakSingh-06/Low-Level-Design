# HLD & LLD view for a Movie Ticket Booking Application

## The HLD View
  1. **`User Service:`** Login, Profile detail
  2. **`Movie Service:`** Available movies, Theaters, Timings
  3. **`Booking Service:`** Picking seats, holding seats, confirm or cancel seats
  4. **`Payment Service:`** Talks to payment gateway or bank.
  5. **`Notification Service:`** Sends emails, SMS, and WhatsApp tickets.

  * A database stores everything.
  * Implement a cache layer (e.g., Redis) to avoid querying the database multipletimes. Cache keeps the hot data in memory.
  * A load balancer to balance the load (number of requests coming to the server) among different servers.

### Ques: A big movie releases, and 1 million users open the app at the same time. How do we handle it?

1. **`CDN:`** Add a `Content Delivery Network (CDN)` for keeping the static data (e.g., images and videos), such as movie trailer and posters. These static assets will be served from a CDN server near to the user.

2. **`Rate Limiter:`** Let requests hit the server in a few thousands

3. **`Load Balancer:`** Spreads traffic across servers.

4. **`Cache Layer:`** Add a cache layer (e.g., Redis cache) to cache frequently asked data.

```mermaid
%%{init: {'theme': 'dark', 'flowchart': {'curve': 'stepAfter'}}}%%
flowchart LR
    U("Users<br/>(1 Million)")
    CDN("CDN")
    RL("Rate<br/>Limiter")
    LB("Load<br/>Balancer")

    subgraph Servers [" "]
        direction TB
        S1("Server-1")
        S2("Server-2")
        S3("Server-3")
    end

    RC("Redis<br/>Cache")
    DB("Database<br/>(Main, Replicas, Sharding)")

    subgraph Async [" "]
        direction TB
        MQ("Message<br/>Queue<br/>( Kafka )")
        NS("Notification<br/>Service")
        MQ --> NS
    end

    U --> CDN --> RL --> LB
    LB --> S1
    LB --> S2
    LB --> S3
    Servers --> RC
    Servers --> DB
    RC --> MQ

    %% Styling to match the dark theme & white outlines
    classDef box fill:#181818,stroke:#ffffff,stroke-width:1.5px,color:#ffffff;
    class U,CDN,RL,LB,S1,S2,S3,RC,DB,MQ,NS box;
    style Servers fill:#181818,stroke:#ffffff,stroke-width:1.5px,rx:10,ry:10;
    style Async fill:transparent,stroke:none;
```

## The LLD View ( Java )

| Class | Type | What it is |
| :--- | :--- | :--- |
| `SeatStatus` | enum | `AVAILABLE`, `LOCKED`, `BOOKED` |
| `BookingStatus` | enum | `PENDING`, `CONFIRMED`, `CANCELLED` |
| `Movie` | class | name, duration |
| `User` | class | the person booking |
| `Seat` | class | seat number + its status |
| `Show` | class | one movie at one time, **has many** `Seat`s |
| `Booking` | class | **one** `User`, **one** `Show`, **some** `Seat`s |
| `BookingService` | class | the manager that locks seats safely |
| `Main` | class | runs the demo |

## The LLD View ( TypeScript )

| Name | Type | What it is |
| :--- | :--- | :--- |
| `SeatStatus` | `type` (union) | `'AVAILABLE' \| 'LOCKED' \| 'BOOKED'` |
| `BookingStatus` | `type` (union) | `'PENDING' \| 'CONFIRMED' \| 'CANCELLED'` |
| `Movie` | `interface` | name, duration |
| `User` | `interface` | the person booking |
| `Seat` | `interface` | seat number + its status |
| `Show` | `interface` | one movie at one time, **has many** `Seat`s |
| `Booking` | `interface` | **one** `User`, **one** `Show`, **some** `Seat`s |
| `BookingService` | `class` | the manager that locks seats safely |
| `main.ts` / `index.ts` | function / script | runs the demo |

## The LLD View ( JavaScript )

| Entity | Type | What it is |
| :--- | :--- | :--- |
| `SeatStatus` | `Object.freeze()` | `AVAILABLE`, `LOCKED`, `BOOKED` |
| `BookingStatus` | `Object.freeze()` | `PENDING`, `CONFIRMED`, `CANCELLED` |
| `Movie` | class (or object) | name, duration |
| `User` | class (or object) | the person booking |
| `Seat` | class | seat number + its status |
| `Show` | class | one movie at one time, **has many** `Seat`s |
| `Booking` | class | **one** `User`, **one** `Show`, **some** `Seat`s |
| `BookingService` | class / module | the manager that locks seats safely (handles async/state locks) |
| `main.js` / `index.js` | script / entry point | runs the demo |
