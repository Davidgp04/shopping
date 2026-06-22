function App() {
  return (
    <div className="App">
      <h1>Hello World!</h1>
    </div>
  );
}

function MyList(){
  const items = ['Milk', 'Eggs', 'Bread'];
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export default App;
export { MyList };