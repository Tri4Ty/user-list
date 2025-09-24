import "./styles.css";

// A specific user object you can add to the list
const NEW_USER = { name: "Josh Grey", email: "joshG@grey.com" };

export default function App() {
  // TODO: Load a list of users from https://jsonplaceholder.typicode.com/users
  //       when the app first renders.

  // TODO: Add a way to append NEW_USER to the list.

  // TODO: Add a search field that lets you filter the list of users by name.

  // TODO: Display how many times NEW_USER has been added.

  // TODO: Add a button that, when clicked, moves focus to the search field.

  // Bonus: Extract the rendering of a single user into its own component.
  // Bonus: Add some basic styling in styles.css.

  return (
    <div className="App">
      <h1>React Fundamentals Exercise (2025)</h1>

      {/* Search Section */}
      <div className="search">
        <input type="text" placeholder="Search users..." />
      </div>

      {/* User List Section */}
      <ol>
        {/* put user list here */}
        <li>
          <div>Name: (Placeholder)</div>
          <div>Email: (Placeholder)</div>
        </li>
      </ol>

      {/* Info Section */}
      <div className="info">
        Newly Added User Count: {/* TODO: Show number here */}
      </div>

      {/* Actions Section */}
      <div className="actions">
        <button>Add User</button> <button>Focus Search Input</button>
      </div>
    </div>
  );
}
