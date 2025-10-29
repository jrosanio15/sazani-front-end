'use client'
import { useEffect, useState } from 'react';
import "./page.css";

export default function ClothingPage() { 

    // clothingItems: stores the array of clothing fetched from the backend.
    const [clothingItems, setClothingItems] = useState([]);
    // searchQuery: stores what the user types in the search bar.
    const [searchQuery, setSearchQuery] = useState("");
    const [userEmail, setUserEmail] = useState("");

    useEffect(() => {
        fetchStore();

        // load email from localStorage
        const email = localStorage.getItem("userEmail");
        if (email) {
            setUserEmail(email);
        }
    }, []);

    // fetches data from /store, and updates the clothingItems state.
    const fetchStore = () => {
        // sends the get request
        fetch("http://localhost:8080/store")
            .then((res) => res.json())
            .then((data) => setClothingItems(data))
            .catch((err) => console.error("Error fetching clothing:", err));
    };

    const deleteItem = (id) => {
        if (window.confirm("Are you sure you want to delete this item?")) {
            fetch(`http://localhost:8080/store/${id}`, {
            method: "DELETE",
            })
            .then((res) => {
                if (!res.ok) throw new Error("Failed to delete item.");
                return res.text();
            })
            .then(() => {
                alert("Item deleted successfully.");
                fetchStore();
            })
            .catch((err) => console.error("Error:", err));
        }
    };

    const searchStore = () => {
        fetch(`http://localhost:8080/store/search?query=${encodeURIComponent(searchQuery)}`)
            .then((res) => res.json())
            .then((data) => setClothingItems(data))
            .catch((err) => console.error("Search error:", err));
    };

    const handleLogout = () => {
        localStorage.removeItem("userEmail"); // clear saved email
        window.location.href = "/login"; // go back to login page
    };

    return (
    <div>
        <button onClick={handleLogout}>Log Out</button>
        <h3>Welcome {userEmail ? userEmail : "Guest"}!</h3>
        <h2>All Clothing Items in the Store</h2>

        <div style={{ textAlign: "center", marginTop: "20px" }}>
            <input
                type="text"
                placeholder="Search by size, style, or color"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button onClick={searchStore}>Search</button>
            <button onClick={fetchStore}>Clear</button>
        </div>
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <button
                onClick={() => (window.location.href = "addItem")}
                style={{ fontSize: "18px", padding: "10px 20px" }}
            >
                Add New Item
            </button>
        </div>

        <table>
        <thead>
            <tr>
            <th>ID</th>
            <th>Size</th>
            <th>Style</th>
            <th>Color</th>
            <th>Price</th>
            <th>Image</th>
            <th>Edit</th>
            <th>Delete</th>
            </tr>
        </thead>
        <tbody>
            {clothingItems.map((item) => (
            <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.size}</td>
                <td>{item.style}</td>
                <td>{item.color}</td>
                <td>${item.price}</td>
                <td>
                <img src={item.image_url} alt={item.style} width="150" />
                </td>
                <td>
                <a href={`editSizes.html?id=${item.id}`}>Edit</a>
                </td>
                <td>
                <button onClick={() => deleteItem(item.id)}>Delete</button>
                </td>
            </tr>
            ))}
        </tbody>
        </table>
    </div>
    );
}
