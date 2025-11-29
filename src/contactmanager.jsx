import React, { Component } from "react";

class ContactManager extends Component {
  constructor(props) {
    super(props);
    this.state = {
      contacts: [],
      name: "",
      email: "",
      mobile:"",
      isEditing: false,
      editIndex: null,
    };
  }

  // 🧠 Load contacts from localStorage when app starts
  componentDidMount() {
    const savedContacts = JSON.parse(localStorage.getItem("contacts"));
    if (savedContacts) {
      this.setState({ contacts: savedContacts });
    }
  }

  // 💾 Save contacts to localStorage whenever updated
  componentDidUpdate(prevProps, prevState) {
    if (prevState.contacts !== this.state.contacts) {
      localStorage.setItem("contacts", JSON.stringify(this.state.contacts));
    }
  }

  // 🔹 Handle input changes
  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
    
  };



  // ➕ Add or Update contact
  handleSubmit = (e) => {
    e.preventDefault();
    const { name, email,mobile, contacts, isEditing, editIndex } = this.state;

    if (!name || !email || !mobile) {
      alert("Please fill in all fields");
      return;
    }

    if (isEditing) {
      // ✏️ Update existing contact
      const updatedContacts = [...contacts];
      updatedContacts[editIndex] = { name, email,mobile };
      this.setState({
        contacts: updatedContacts,
        name: "",
        email: "",
        mobile:"",
        isEditing: false,
        editIndex: null,
      });
    } else {
      // ➕ Add new contact
      const newContact = { name, email ,mobile};
      this.setState({
        contacts: [...contacts, newContact],
        name: "",
        email: "",
        mobile:""
      });
    }
  };

  // 🗑️ Delete contact
  handleDelete = (index) => {
    const filteredContacts = this.state.contacts.filter((_, i) => i !== index);
    this.setState({ contacts: filteredContacts });
  };

  // 🖊️ Edit contact
  handleEdit = (index) => {
    const contact = this.state.contacts[index];
    this.setState({
      name: contact.name,
      email: contact.email,
      mobile:contact.mobile,
      isEditing: true,
      editIndex: index,
    });
  };

  render() {
    const { name, email, mobile,contacts, isEditing } = this.state;

    return (
      <div style={styles.container}>
        <h1>📇 Contact Manager</h1>

        {/* Input Form */}
        <form onSubmit={this.handleSubmit} style={styles.form}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={name}
            onChange={this.handleChange}
            style={styles.input}
            autoFocus
            
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={this.handleChange}
            style={styles.input}
          />
          <input type="text" 
            name="mobile"
            placeholder="mobile number"
            value={mobile}
            onChange={this.handleChange}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            {isEditing ? "Update Contact" : "Add Contact"}
          </button>
        </form>

        {/* Contact List */}
        <h3>Contacts:</h3>
        {contacts.length === 0 ? (
          <p>No contacts found...</p>
        ) : (
          <ul style={styles.list}>
            {contacts.map((contact,index) => (
              <li key={index} style={styles.listItem}>
                <span style={{display:"flex",flexDirection:"column"}}>
                  <strong>{contact.name}</strong> 
                  <strong>{contact.mobile}</strong>
                  <strong>{contact.email}</strong>
                </span>
                <div>
                  <button
                    onClick={() => this.handleEdit(index)}
                    style={styles.editBtn}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => this.handleDelete(index)}
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}

// 🎨 Basic Inline Styles
const styles = {
  container: {
    maxWidth: "500px",
    margin: "50px auto",
    padding: "20px 90px 20px 90px", 
    backgroundColor: "skyblue",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    textAlign: "center",
    marginLeft:"25rem",
    boxShadow:"0px 0px 10px black"
    
  },
  form: { display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" },
  input: { padding: "10px", borderRadius: "5px", border: "1px solid #ccc" },
  button: {
    padding: "10px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer",
  },
  list: { listStyle: "none"},
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    boxShadow: "0 0 5px rgba(0,0,0,0.1)",
    width:"30rem"
  },
  editBtn: {
    backgroundColor: "#ffc107",
    border: "none",
    padding: "5px 8px",
    borderRadius: "5px",
    marginRight: "5px",
    cursor: "pointer",
  },
  deleteBtn: {
    backgroundColor: "#dc3545",
    border: "none",
    padding: "5px 8px",
    borderRadius: "5px",
    cursor: "pointer",
    color: "#fff",
  },
};

export default ContactManager;
