# What is SOLID, and why should you care?

`SOLID` is a set of 5 rules for writing classes that are easy to change. They were made popular by `Robert C. Martin ("Uncle Bob")`.

| Letter | Principle | One-line meaning |
| :--- | :--- | :--- |
| `S` | Single Responsibility | A class should have only one reason to change |
| `O` | Open / Closed | Add new features by adding code, not by editing old code |
| `L` | Liskov Substitution | A child class must work anywhere the parent works |
| `I` | Interface Segregation | Many small interfaces are better than one fat one |
| `D` | Dependency Inversion | Depend on interfaces, not on concrete classes |

| Principle | Smell (how to spot the problem) | Fix |
| --- | --- | --- |
| `S`RP | One class changes for many different reasons; class name has "And" / "Manager" doing everything | Split into classes with one job each |
| `O`CP | Growing `if-else` / `switch` on a type | Interface + one class per type `|`
| `L`SP | Child throws "not supported", has empty overrides, or callers check `instanceof` | Fix the hierarchy so the parent only promises what all children can do |
| `I`SP | Classes implement methods they don't need | Split the fat interface into small ones `|`
| `D`IP | `new ConcreteClass()` inside business logic; hard to test | Depend on an interface, inject the real object |
