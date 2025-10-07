
# Creating a Branch

Using descriptive branch names might seem like a chore, but it also helps elevate the appeal of the repository. Make sure the branch name is explanatory.

## The branch name should be structured as follows:
```
<type>/<Jira ticket number>/<description>
```


---

## Use Descriptive Commit Messages

Using descriptive commit messages might seem like a chore, but it also helps elevate the appeal of the repository. Make sure the commit message is explanatory.

## The commit message should be structured as follows:
```
<type>/<Jira ticket number>[optional scope]: <description>

[optional body]

[optional footer]
```

The commit contains the following structural elements, to communicate intent to the consumers of your library:

- **fix**: a commit of the type `fix` patches a bug in your codebase (this correlates with PATCH in semantic versioning).
- **feat**: a commit of the type `feat` introduces a new feature to the codebase (this correlates with MINOR in semantic versioning).
- **BREAKING CHANGE**: a commit that has the text `BREAKING CHANGE:` at the beginning of its optional body or footer section introduces a breaking API change (correlating with MAJOR in semantic versioning). A breaking change can be part of commits of any type. E.g., a `fix`, `feat`, & `chore` types would all be valid, in addition to any other type.

Other commit types such as:
- `chore`
- `docs`
- `style`
- `refactor`
- `perf`
- `test`
- and others are allowed.

We also recommend `improvement` for commits that improve a current implementation without adding a new feature or fixing a bug. Notice these types are not mandated by the conventional commits specification, and have no implicit effect in semantic versioning (unless they include a `BREAKING CHANGE`, which is NOT recommended). A scope may be provided to a commit’s type to provide additional contextual information and is contained within parenthesis. E.g., `feat(parser): add ability to parse arrays`.

---

## Examples

### Commit message with description and breaking change in body:
```
feat/IN-123: allow provided config object to extend other configs

BREAKING CHANGE: `extends` key in config file is now used for extending other config files
```

### Commit message with no body:
```
docs/IN-123: correct spelling of CHANGELOG
```

### Commit message with scope:
```
feat(lang)/IN-123: added polish language
```

### Commit message for a fix using an (optional) issue number:
```
fix/IN-123: minor typos in code

see the issue for details on the typos fixed

fixes issue #12
```
