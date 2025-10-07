# [Your Project's Name] Architecture

For visualising software architecture, we have adopted the [C4 Model](https://c4model.com/).

For higher-level diagrams ([Landscape](https://c4model.com/diagrams/system-landscape), [Context](https://c4model.com/diagrams/system-context), [Container](https://c4model.com/diagrams/container)) we use [Miro](https://miro.com/) and [Confluence](https://peakadventuretravel.atlassian.net/wiki/home), as they *should* change less frequently.

Lower-level technical diagrams ([Component](https://c4model.com/diagrams/component), [Code](https://c4model.com/diagrams/code)) will often require updating along with code changes, so it makes sense to do diagrams-as-code. This file is a How-To diagram-as-code using the C4 standard, via [C4-PlantUML](https://github.com/plantuml-stdlib/C4-PlantUML).

## What is C4?

According to <https://c4model.com/>:
> The C4 model is an easy to learn, developer friendly approach to software architecture diagramming. Good software architecture diagrams assist with communication inside and outside of software development/product teams, efficient onboarding of new staff, architecture reviews/evaluations, risk identification (e.g. risk-storming), threat modelling, etc.

Very simply, it defines four levels of [abstraction](https://c4model.com/abstractions) which drill up/down in view from System <-> Container <-> Component <-> Code.

As higher-level abstractions like [Systems](https://c4model.com/abstractions/software-system) and [Containers](https://c4model.com/abstractions/container) are more solution-oriented, the [Architecture Team](https://peakadventuretravel.atlassian.net/wiki/spaces/ARCH/pages/140378190/Who+are+we#Architecture-Team) owns these levels of diagrams. [Components](https://c4model.com/abstractions/component) and [Code](https://c4model.com/abstractions/code) change more frequently (usually when making code changes) are the domain of software engineers and therefore it makes sense that they should live in Git repos like this one.

*NOTE: If a container is entirely encapsulated in a single repository, then it makes sense to have the container diagram in it's repo in addition to the component diagrams.*

## Visualising diagrams

* To render PlantUML diagrams in your browser, please download the Chrome Extension [PlantUML Visualizer](https://chromewebstore.google.com/detail/plantuml-visualizer/ffaloebcmkogfdkemcekamlmfkkmgkcf)
* To render in your IDE, please download Visual Studio Code Extension [PlantUML](https://marketplace.visualstudio.com/items?itemName=jebbs.plantuml)

### Why PlantUML?

Currently GitHub supports [MermaidJS diagram visualisation](https://github.blog/developer-skills/github/include-diagrams-markdown-files-mermaid/) out of the box, and Mermaid does have [C4 support](https://mermaid.js.org/syntax/c4.html). Unfortunately, Mermaid's support for C4 visualisations is below par at the time of writing, see [this example](https://github.com/intrepid-travel/c4-example/blob/main/README.md#mermaid-c4-component-diagram) for yourself.

Also, Mermaid's C4 support is in fact an implementation of [C4-PlantUML](https://github.com/plantuml-stdlib/C4-PlantUML) (compare it with [C4 support](https://mermaid.js.org/syntax/c4.html), it is identical). So if/when Mermaid's visual support for C4 improves, we can switch to it with basically zero rework.

*Ergo, vis-a-vis, concordantly*<sup>[?](https://villains.fandom.com/wiki/Larry_the_Architect)</sup>, for the time being we will use C4-PlantUML to visualise diagrams. This requires you to be add an extension to your browser or IDE to be able to render the PlantUML diagrams (see links above).

*(And yes, you could generate the diagrams via plantuml.com or commit the generated image into the repo, but that requires extra steps every time you make a change, so for now, a simple extension will do.)*

## Example

To keep repos clean, please define diagrams as PlantUML inside the /puml folder as .puml (raw) files and `!include` them as you need here in this file like this:

```plantuml
@startuml
!include https://raw.githubusercontent.com/intrepid-travel/IntrepidRepo-Template/refs/heads/architecture-docs/docs/puml/example-c4-component.puml?token=GHSAT0AAAAAACY4V7ETN63L3F6LCWJ6R5IIZY2654Q!0
@enduml
```
