# The Class Diagram

Each **class** is a box with three parts: the **name**, its **attributes** (data), and its **operations** (methods).  
Visibility markers: `+` **public**, `-` **private**, `#` **protected**.

```text
+------------------------------+
|           Booking            |  <- class name
+------------------------------+
| - user: User                 |  <- fields (data)
| - show: Show                 |
| - status: BookingStatus      |
+------------------------------+
| + confirm(): void            |  <- methods (actions)
| + getStatus(): BookingStatus |
+------------------------------+
```

### Interfaces and Abstract Classes

* An **interface** is marked `<<interface>>` above its name (like `PaymentMethod`).
* An **abstract class** has its name in *italics* or marked `<<abstract>>`.

### Arrows (connections between classes)

The arrows between boxes are the whole point, they say *who depends on whom*:

| Strength | Arrow | Name | Meaning | Example |
| :--- | :--- | :--- | :--- | :--- |
| ♦️♦️♦️♦️♦️♦️<br/>***Strongest*** | `───▷` (solid line, hollow triangle) | **Inheritance ("is-a")** | Child class extends parent | `SavingsAccount` **extends** `Account`<br/>`Car` is a `Vehicle` |
| ♦️♦️♦️♦️♦️ | `┄┄▷` (dashed line, hollow triangle) | **Realization (implements an interface)** | Class implements an interface | `Account` realizes `Statement`<br/>`UpiPayment` implements `PaymentMethod` |
| ♦️♦️♦️♦️ | `───◆` (filled diamond) | **Composition ("owns" or "has-a", strong)** | Parts die with the whole | Destroy the `Account` and its `TransactionLog` dies with it<br/>`Show` has `Seat`s (seats are created inside `Show`) |
| ♦️♦️♦️ | `───◇` (hollow diamond) | **Aggregation ("has-a", weak)** | Parts can live without the whole | `Team` has `Player`s |
| ♦️♦️ | `───>` (solid line, arrow) | **Association ("uses / knows")** | One class holds a reference to another | `Booking` knows its `User` |
| ♦️<br/>***Weakest*** | `┄┄>` (dashed line, arrow) | **Dependency ("uses for a moment")** | Used only inside a method | `PaymentService` uses `PaymentMethod` in `checkout()` |

 
> *`Rule of Thumb:` Prefer the **weakest** relationship that does the job. Composition over Inheritance, Dependency over Composition. <br />`Looser coupling = Easier change`.*

### Numbers on lines (Multiplicity)

| Mark | Meaning | Example |
| :--- | :--- | :--- |
| `1` | exactly one | A `Member` has exactly one `LibraryCard` |
| `0..1` | zero or one | A `Person` has 0 or 1 `Passport` |
| `*` or `0..*` | zero or many | A `Customer` has zero or many `Order`s |
| `1..*` | one or many | A `House` has 1 or more `Room`s |
| `0..3` | a fixed ramge | A `Member` can borrow 0 to 3 `Book`s |

**Example:** `Show 1 ◆─── * Seat` means **one show has many seats.**
