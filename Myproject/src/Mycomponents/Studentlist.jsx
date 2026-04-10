// function Studentlist() {
//   const Studentist = () => {
//     const students = [
//       { name: "Ali", age: 14, class: "8th" },
//       { name: "Sara", age: 15, class: "9th" },
//       { name: "Ahmed", age: 13, class: "7th" },
//     ];

//     return (
//       <div>
//         <h2>Student List</h2>
//         <ul className="user">
//           {students.map((student, index) => (
//             <li key={index}>
//               <strong>Name:</strong> {student.name} | <strong>Age:</strong>{" "}
//               {student.age} | <strong>Class:</strong> {student.class}
//             </li>
//           ))}
//         </ul>
//       </div>
//     );
//   };
// }

// export default Studentlist;

// task two

function Studentlist() {
  const ProductList = () => {
    const products = [
      { id: 1, name: "Laptop", price: "$800", category: "Electronics" },
      { id: 2, name: "Smartphone", price: "$500", category: "Electronics" },
      { id: 3, name: "Shoes", price: "$60", category: "Fashion" },
      { id: 4, name: "Watch", price: "$120", category: "Accessories" },
      { id: 5, name: "Backpack", price: "$40", category: "Bags" },
    ];

    return (
      <div>
        <h2>Product List</h2>
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              <strong>Name:</strong> {product.name} | <strong>Price:</strong>{" "}
              {product.price} | <strong>Category:</strong> {product.category}
            </li>
          ))}
        </ul>
      </div>
    );
  };
}

export default Studentlist;
