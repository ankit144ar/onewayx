import React,{useState} from 'react';

function Popup({onClose}) {
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setSubmitted(false);
    }, 3000);
  };

  return (
   <div className="popup">
      <div className="popup-inner">
        {submitted ? (
          <p>Form submitted!</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Your Full Name*" value={formData.name} onChange={handleChange} />
            <input type="email" name="email" placeholder="Your Email*" value={formData.email} onChange={handleChange} />
            <input type="company" name="company" placeholder="Your Company Name" value={formData.company} onChange={handleChange} />
            <button type="submit">Submit</button>
          </form>
        )}
      </div>
    </div>
  )
}

export default Popup
