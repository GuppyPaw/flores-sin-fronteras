import { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        lastName: '',
        email: '',
        msg: '',
    });

    const handleChange = (e) => {
        setFormData({
        ...formData,
        [e.target.id]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Datos a enviar:", formData);

        //enviarDatosAlServicio(formData);
        resetForm();
    };

    const resetForm = () => {
        setFormData({
            name: '',
            lastName: '',
            email: '',
            msg: '',
        });
    }

    return (
        <form className="contact-form-container" onSubmit={handleSubmit}>
            <h2>Contáctanos</h2>
            <div className='contact-form-group'>
                <div className='contact-form-input'>
                    <label htmlFor="nombre">Nombre*</label>
                    <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    />
                </div>

                <div className='contact-form-input'>
                    <label htmlFor="apellido">Apellido</label>
                    <input
                    type="text"
                    id="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    />
                </div>
            </div>

            <div className='contact-form-group'>
                <div className='contact-form-input'>
                    <label htmlFor="correo">Correo*</label>
                    <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="ej. nombre@ejemplo.com"
                    />
                </div>
            </div>

            <div className='contact-form-input'>
                <label htmlFor="mensaje">Mensaje*</label>
                <textarea
                id="msg"
                value={formData.msg}
                onChange={handleChange}
                rows="6"
                placeholder="Escribe tu mensaje aquí..."
                required
                ></textarea>
            </div>

            <div className='contact-form-input'>
                <button type="submit">Enviar</button>
            </div>
        </form>
    );
}
export default Contact;