import React, { useEffect, useState } from "react";
import { getRec, setRec } from "../utils/localstoreg";

const FormPages = () => {
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    select: "",
    message: "",
  });

  const [data, setData] = useState(getRec("users") ?? []);
  const [deletedData, setDeletedData] = useState(getRec("deletedUsers") ?? []);
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    setRec("users", data);
  }, [data]);

  useEffect(() => {
    setRec("deletedUsers", deletedData);
  }, [deletedData]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { firstName, lastName, email, phone, select, message } = user;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!firstName.trim()) return alert("First Name is required");
    if (!lastName.trim()) return alert("Last Name is required");
    if (!emailRegex.test(email)) return alert("Invalid email");
    if (!phoneRegex.test(phone)) return alert("Invalid phone");
    if (!select) return alert("Select option");
    if (!message.trim()) return alert("Message required");

    if (isEdit) {
      setData(data.map((item) => (item.id === user.id ? user : item)));
      setIsEdit(false);
    } else {
      const newUser = { ...user, id: Date.now() };
      setData([...data, newUser]);
    }

    setUser({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      select: "",
      message: "",
    });
  };

  const handleEdit = (item) => {
    setUser({ ...item });
    setIsEdit(true);
  };

  const handleDelete = (id) => {
    const deletedUser = data.find((item) => item.id === id);
    setData(data.filter((item) => item.id !== id));
    if (deletedUser) setDeletedData([...deletedData, deletedUser]);
    setIsEdit(false);

    setUser({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      select: "",
      message: "",
    });
  };

  const handleRestore = (id) => {
    const restored = deletedData.find((item) => item.id === id);
    if (!restored) return;
    setData([...data, restored]);
    setDeletedData(deletedData.filter((item) => item.id !== id));
  };

  const handleClearAll = () => {
    setData([]);
    setDeletedData([]);
    setRec("users", []);
    setRec("deletedUsers", []);
  };

  return (
    <section className="form-section form-bg d-flex align-items-center justify-content-center">
      <div className="container">
        <div className="row justify-content-center">

          <div className="col-lg-6 mb-4">
            <div className="form p-4">
              <h2 className="form-heading text-center">
                {isEdit ? "Edit User" : "User Form"}
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  <div className="col-md-6">
                    <input
                      name="firstName"
                      value={user.firstName}
                      onChange={handleChange}
                      placeholder="First Name"
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      name="lastName"
                      value={user.lastName}
                      onChange={handleChange}
                      placeholder="Last Name"
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      name="email"
                      value={user.email}
                      onChange={handleChange}
                      placeholder="Email"
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      name="phone"
                      value={user.phone}
                      onChange={handleChange}
                      placeholder="Phone"
                      className="form-control"
                    />
                  </div>

                  <div className="col-12">
                    <select
                      name="select"
                      value={user.select}
                      onChange={handleChange}
                      className="form-select"
                    >
                      <option value="">Select Option</option>
                      <option value="Branding">Branding</option>
                      <option value="Web">Web</option>
                      <option value="UI/UX">UI/UX</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <textarea
                      name="message"
                      value={user.message}
                      onChange={handleChange}
                      placeholder="Message"
                      className="form-control"
                      rows="3"
                    />
                  </div>

                  <div className="col-12">
                    <button className="btn btn-primary w-100">
                      {isEdit ? "Update" : "Submit"}
                    </button>
                  </div>

                </div>
              </form>
            </div>
          </div>

          <div className="col-lg-10">
            <div className="text-center mb-3">
              <button onClick={handleClearAll} className="btn btn-danger">
                Clear All Data
              </button>
            </div>

            <div className="table-responsive mb-4">
              <h3 className="text-white text-center">View Data</h3>
              <table className="table table-dark table-bordered text-center">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length === 0 ? (
                    <tr>
                      <td colSpan="5">No Data</td>
                    </tr>
                  ) : (
                    data.map((item, i) => (
                      <tr key={item.id}>
                        <td>{i + 1}</td>
                        <td>{item.firstName} {item.lastName}</td>
                        <td>{item.email}</td>
                        <td>{item.phone}</td>
                        <td>
                          <button onClick={() => handleEdit(item)} className="btn btn-success btn-sm me-2">
                            Edit
                          </button>
                          <button onClick={() => handleDelete(item.id)} className="btn btn-danger btn-sm">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="table-responsive">
              <h3 className="text-white text-center">Deleted Data</h3>
              <table className="table table-dark table-bordered text-center">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {deletedData.length === 0 ? (
                    <tr>
                      <td colSpan="5">No Deleted Data</td>
                    </tr>
                  ) : (
                    deletedData.map((item, i) => (
                      <tr key={item.id}>
                        <td>{i + 1}</td>
                        <td>{item.firstName}</td>
                        <td>{item.email}</td>
                        <td>{item.phone}</td>
                        <td>
                          <button onClick={() => handleRestore(item.id)} className="btn btn-warning btn-sm">
                            Restore
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default FormPages;