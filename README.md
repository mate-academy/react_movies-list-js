# Movies List

> DON'T use Typescirpt in this task

You are given movies loaded from the API and initial markup. Your task is to:

1. Render movies from a given `moviesFromServer` array (for the simplicity, you can do it inside the `App` and split later).
1. Extract a `.movies` block to a `MovieList` component.
1. The `App` should pass the `moviesFromServer` to the `MovieList` as a `movies` prop.
1. Extract a `.card` block to a `MovieCard` component.
1. The `MovieList` should pass a `movie` to the `MovieCard`.
1. Use `movie.imdbId` as a key.
1. Keep `data-cy` attributes: data-cy="Sidebar", data-cy="Movie", data-cy="MovieImage", data-cy="MovieTitle", data-cy="MovieDescription", data-cy="MovieDescription" to pass the tests.

## Instructions
- Install Prettier Extention and use this [VSCode settings](https://mate-academy.github.io/fe-program/tools/vscode/settings.json) to enable format on save.
- Implement a solution following the [React task guideline](https://github.com/mate-academy/react_task-guideline#react-tasks-guideline).
- Open one more terminal and run tests with `npm test` to ensure your solution is correct.
- Replace `<your_account>` with your Github username in the [DEMO LINK](https://Ezero1.github.io/react_movies-list-js/) and add it to the PR description.



Вам надано фільми, завантажені з API,    та початкову розмітку. Ваша задача полягає в наступному:

Відрендерити фільми з заданого масиву moviesFromServer (для простоти, ви можете зробити це всередині додатку, а потім розділити його).
Витягти блок .movies у компонент MovieList.
Додаток має передати moviesFromServer до MovieList як реквізит фільмів.
Витягніть блок .card до компонента MovieCard.
MovieList має передати фільм до MovieCard.
Використовуйте movie.imdbId як ключ.
Зберігайте всі атрибути data-cy для проходження тестів.
Інструкції

Translated with DeepL.com (free version)