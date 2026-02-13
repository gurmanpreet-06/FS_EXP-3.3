import { useState } from "react";
import { Person, Student, Teacher } from "./PersonHierarchy";

function App() {
  const [type, setType] = useState("Person");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [extra, setExtra] = useState("");
  const [people, setPeople] = useState([]);

  const handleAdd = () => {
    if (!name || !age) return;

    let newPerson;

    if (type === "Student") {
      newPerson = new Student(name, age, extra);
    } else if (type === "Teacher") {
      newPerson = new Teacher(name, age, extra);
    } else {
      newPerson = new Person(name, age);
    }

    setPeople([...people, { obj: newPerson, type }]);

    setName("");
    setAge("");
    setExtra("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-10">
      <h1 className="text-5xl font-bold text-center mb-12">
        Person Class Hierarchy
      </h1>

      {/* Form */}
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-md mb-8">
        <div className="flex gap-4 mb-4">
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="p-3 border rounded-lg"
          >
            <option>Person</option>
            <option>Student</option>
            <option>Teacher</option>
          </select>

          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 p-3 border rounded-lg"
          />

          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-32 p-3 border rounded-lg"
          />
        </div>

        {(type === "Student" || type === "Teacher") && (
          <input
            type="text"
            placeholder={type === "Student" ? "Major" : "Subject"}
            value={extra}
            onChange={(e) => setExtra(e.target.value)}
            className="w-full p-3 border rounded-lg mb-4"
          />
        )}

        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Add {type}
        </button>
      </div>

      {/* Display */}
      <div className="max-w-3xl mx-auto space-y-6">
        {people.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition"
          >
            <h2 className="text-3xl font-semibold mb-2">
              {item.obj.name} ({item.type})
            </h2>

            <p className="text-lg mb-3">
              Age: {item.obj.age}
            </p>

            <p className="italic text-gray-600 mb-3">
              {item.obj.introduce()}
            </p>

            {item.type === "Student" && (
              <p className="text-lg">
                Major: {item.obj.major}
              </p>
            )}

            {item.type === "Teacher" && (
              <p className="text-lg">
                Teaching: {item.obj.subject}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
