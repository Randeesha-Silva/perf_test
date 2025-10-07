# .puml folder

This folder should contain all the relevant PlantUML files (with the extension `.puml`) related to your project.

The idea is to define them all in one place and import them throughout your repo as you need. This means a single source of truth, less clutter in our repos, and simpler diffs/pull request reviews.

## What is PlantUML?

[PlantUML](https://plantuml.com/) is a diagramming tool which provides a [DSL](https://en.wikipedia.org/wiki/Domain-specific_language) for diagrams as code (specifically UML and related diagrams), rendering them using [Graphvis](https://graphviz.org/) via the [DOT Language](https://graphviz.org/doc/info/lang.html).

## Importing diagrams

Once defined and stored in this folder as `.puml` files, these diagrams can then be imported and used elsewhere via their filename via the PlantUML `!include` keyword (see the relevant [plantuml-documentation.readthedocs.io](https://plantuml-documentation.readthedocs.io/en/latest/diagrams/keywords_common_to_all.html#include-files) entry for more details).

## Example

```plantuml
@startuml
!include https://raw.githubusercontent.com/<org>/<project>/<folder>/<file>.puml
@enduml
```
