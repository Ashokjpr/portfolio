import React, { useState } from "react";

const Contactme = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted:", formData);

        // 👉 Here you can connect backend / EmailJS to send messages
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
    };

    return (
        <section className=' justify-content-center  d-flex flex-wrap  gap-5 py-3 w-full min-vh-100 '>
            <div className="justify-content-center my-5  w-50">
                <div className=" mt-5">
                    <h2 className="fw-bold textshadow text-center ">Contact <span className="text-info">Me</span></h2>
                    <p className="textshadow mt-5 text-right">
                        Have a question, idea, or collaboration proposal? I’d love to hear from you! Whether it’s a project, feedback, or just a friendly hello, feel free to reach out via email, call, or social media. Let’s connect and create something amazing together!
                    </p>
                </div>

                <div>
                    <h4>
                    <i className="bi bi-geo-alt-fill m-1 " style={{ fontSize: "1rem" }}>  Sanganer, Jaipur, Rajasthan </i>
                    </h4>
                    <h4>
                    <i className="bi bi-send-fill m-1 " style={{ fontSize: "1rem" }}> meenaashokkumar260@gmail.com </i>
                    </h4>
                    <h4>
                        <i className="bi bi-telephone-fill m-1 " style={{ fontSize: "1rem" }}>  9588967982</i>
                    </h4>
                </div>



                 <div className='mt-5  d-flex flex-wrap gap-3 pt-4' >
                            <div className='iconborder boxshadow '>
                                <a href="https://www.linkedin.com/in/ashok-kumar-meena" target="_blank" rel="noreferrer" >
                            <i className="bi bi-linkedin m-1   textshadow" style={{ fontSize: "1.5rem"}}></i>
                            </a>
                            </div>
                             <div className='iconborder boxshadow '>
                                <a href="https://github.com/Ashokjpr" target="_blank" rel="noreferrer">
                                <i className="bi bi-github m-1  textshadow" style={{ fontSize: "1.5rem",   }}></i>
                            </a>
                            </div>
                             <div className='iconborder boxshadow '>
                                 <a href="meenaashokkumar260@gmail.com"  target="_blank">
                                <i className="bi bi-envelope-fill m-1  textshadow" style={{ fontSize: "1.5rem"}}></i>
                            </a>
                            </div>
                             <div className='iconborder boxshadow '>
                                 <a href="https://www.instagram.com/ashokkumar95751?igsh=MXFoeXYxNGlzbjNydw==" target="_blank">
                                <i className="bi bi-instagram m-1  textshadow" style={{ fontSize: "1.5rem"}}></i>
                            </a>
                            </div>
                            
                            
                        </div>

            </div>


            <div className="row justify-content-center mt-5  ">
                <div className="col-lg-6 w-100 ">
                    <div
                        className="p-4 rounded-4 boxshadow "
                        style={{ background: "#032861ff", width: '40vw' }}
                    >
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    className="form-control"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">
                                    Your Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="subject" className="form-label">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    className="form-control"
                                    placeholder="Enter subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="message" className="form-label">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    className="form-control"
                                    rows="5"
                                    placeholder="Write your message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn btn-info mt-2 fw-bold boxshadow w-100">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>

        </section>
    );
};


export default Contactme
    ;
