import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const BASE_URL = "https://ttlostandfound.onrender.com";

  const [lostItems, setLostItems] = useState([]);
  const [foundItems, setFoundItems] = useState([]);

  const [lostItemName, setLostItemName] = useState("");
  const [lostDescription, setLostDescription] = useState("");
  const [lostLocation, setLostLocation] = useState("");
  const [lostContact, setLostContact] = useState("");

  const [foundItemName, setFoundItemName] = useState("");
  const [foundDescription, setFoundDescription] = useState("");
  const [foundLocation, setFoundLocation] = useState("");
  const [foundContact, setFoundContact] = useState("");

  const [editingLostId, setEditingLostId] = useState(null);
  const [editingFoundId, setEditingFoundId] = useState(null);

  useEffect(() => {
    fetchLostItems();
    fetchFoundItems();
  }, []);

  const fetchLostItems = async () => {
    const response = await axios.get(`${BASE_URL}/lost`);
    setLostItems(response.data);
  };

  const fetchFoundItems = async () => {
    const response = await axios.get(`${BASE_URL}/found`);
    setFoundItems(response.data);
  };

  /* LOST SECTION */

  const addLostItem = async () => {

    const newItem = {
      itemName: lostItemName,
      description: lostDescription,
      location: lostLocation,
      contactNumber: lostContact
    };

    await axios.post(`${BASE_URL}/lost`, newItem);

    fetchLostItems();

    setLostItemName("");
    setLostDescription("");
    setLostLocation("");
    setLostContact("");
  };

  const editLostItem = (item) => {
    setEditingLostId(item.id);
    setLostItemName(item.itemName);
    setLostDescription(item.description);
    setLostLocation(item.location);
    setLostContact(item.contactNumber);
  };

  const updateLostItem = async () => {

    const updatedItem = {
      itemName: lostItemName,
      description: lostDescription,
      location: lostLocation,
      contactNumber: lostContact
    };

    await axios.put(`${BASE_URL}/lost/${editingLostId}`, updatedItem);

    setEditingLostId(null);

    setLostItemName("");
    setLostDescription("");
    setLostLocation("");
    setLostContact("");

    fetchLostItems();
  };

  const deleteLostItem = async (id) => {
    await axios.delete(`${BASE_URL}/lost/${id}`);
    fetchLostItems();
  };

  /* FOUND SECTION */

  const addFoundItem = async () => {

    const newItem = {
      itemName: foundItemName,
      description: foundDescription,
      location: foundLocation,
      contactNumber: foundContact
    };

    await axios.post(`${BASE_URL}/found`, newItem);

    fetchFoundItems();

    setFoundItemName("");
    setFoundDescription("");
    setFoundLocation("");
    setFoundContact("");
  };

  const editFoundItem = (item) => {
    setEditingFoundId(item.id);
    setFoundItemName(item.itemName);
    setFoundDescription(item.description);
    setFoundLocation(item.location);
    setFoundContact(item.contactNumber);
  };

  const updateFoundItem = async () => {

    const updatedItem = {
      itemName: foundItemName,
      description: foundDescription,
      location: foundLocation,
      contactNumber: foundContact
    };

    await axios.put(`${BASE_URL}/found/${editingFoundId}`, updatedItem);

    setEditingFoundId(null);

    setFoundItemName("");
    setFoundDescription("");
    setFoundLocation("");
    setFoundContact("");

    fetchFoundItems();
  };

  const deleteFoundItem = async (id) => {
    await axios.delete(`${BASE_URL}/found/${id}`);
    fetchFoundItems();
  };

  return (
    <div className="container">

      <h1>Lost and Found Management System</h1>

      {/* LOST SECTION */}
      <div className="section">

        <h2>{editingLostId ? "Update Lost Item" : "Add Lost Item"}</h2>

        <input placeholder="Item Name" value={lostItemName} onChange={(e)=>setLostItemName(e.target.value)} />
        <input placeholder="Description" value={lostDescription} onChange={(e)=>setLostDescription(e.target.value)} />
        <input placeholder="Location" value={lostLocation} onChange={(e)=>setLostLocation(e.target.value)} />
        <input placeholder="Contact Number" value={lostContact} onChange={(e)=>setLostContact(e.target.value)} />

        {editingLostId ? (
          <button onClick={updateLostItem}>Update Lost Item</button>
        ) : (
          <button onClick={addLostItem}>Add Lost Item</button>
        )}

      </div>

      <div className="section">

        <h2>Lost Items</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Item</th>
              <th>Description</th>
              <th>Location</th>
              <th>Contact</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {lostItems.map(item => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.itemName}</td>
                <td>{item.description}</td>
                <td>{item.location}</td>
                <td>{item.contactNumber}</td>
                <td>
                  <button onClick={() => editLostItem(item)}>Edit</button>
                  <button className="delete-btn" onClick={() => deleteLostItem(item.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

      {/* FOUND SECTION */}

      <div className="section">

        <h2>{editingFoundId ? "Update Found Item" : "Add Found Item"}</h2>

        <input placeholder="Item Name" value={foundItemName} onChange={(e)=>setFoundItemName(e.target.value)} />
        <input placeholder="Description" value={foundDescription} onChange={(e)=>setFoundDescription(e.target.value)} />
        <input placeholder="Location" value={foundLocation} onChange={(e)=>setFoundLocation(e.target.value)} />
        <input placeholder="Contact Number" value={foundContact} onChange={(e)=>setFoundContact(e.target.value)} />

        {editingFoundId ? (
          <button onClick={updateFoundItem}>Update Found Item</button>
        ) : (
          <button onClick={addFoundItem}>Add Found Item</button>
        )}

      </div>

      <div className="section">

        <h2>Found Items</h2>

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Item</th>
              <th>Description</th>
              <th>Location</th>
              <th>Contact</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {foundItems.map(item => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.itemName}</td>
                <td>{item.description}</td>
                <td>{item.location}</td>
                <td>{item.contactNumber}</td>
                <td>
                  <button onClick={() => editFoundItem(item)}>Edit</button>
                  <button className="delete-btn" onClick={() => deleteFoundItem(item.id)}>Delete</button>
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default App;