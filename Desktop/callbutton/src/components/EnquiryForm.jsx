import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import emailjs from "emailjs-com";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ReCAPTCHA from "react-google-recaptcha";

const EnquiryForm = ({ isFormOpen, setIsFormOpen }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");
  const [token, setToken] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRecaptchaChange = (t) => {
    if (!token) {
      setToken(t);
    }
  };

  const handleNameChange = (event) => {
    setName(event.target.value);
  };

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const handlePhoneChange = (event) => {
    setPhone(event.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!phone) {
      setIsLoading(false);
      return toast.error("Please enter your phone number.");
    } else if (!name) {
      setIsLoading(false);
      return toast.error("Please enter your name.");
    } else if (!email) {
      setIsLoading(false);
      return toast.error("Please enter your email.");
    } else if (!course) {
      setIsLoading(false);
      return toast.error("Please select a course.");
    }

    emailjs
      .send(
        "service_6r2ptun",
        "template_9iyfz08",
        {
          name,
          email,
        },
        "qiUHTcUj0FRZ3szX2"
      )
      .then(
        (result) => {
          emailjs
            .send(
              "service_x1my42k",
              "template_hxmuuzl",
              {
                name,
                email,
                message: course,
                number: phone,
              },
              "qiUHTcUj0FRZ3szX2"
            )
            .then((result) => {
              setIsLoading(false);
              toast.success(`We will contact you soon, ${name}`, {
                autoClose: 2000,
              });
              setToken("");
              setEmail("");
              setName("");
              setPhone("");
              setCourse("");

              setTimeout(() => {
                setIsFormOpen(false);
              }, 2000);
            })
            .catch((error) => {
              setIsLoading(false);
              toast.error("Oops! Something went wrong.");
            });
        },
        (error) => {
          setIsLoading(false);
          toast.error("Oops! Something went wrong.");
        }
      );
    e.target.reset();
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setToken("");
  };

  return (
    <div className="box">
      <form
        className={`fab-form ${isFormOpen ? "acitve" : ""}`}
        onSubmit={handleSubmit}
        style={{
          borderRadius: "20px",
        }}
      >
        <h4 className="text-center">Enquire Now</h4>
        <IoClose className="close-icon" onClick={handleCloseForm} />

        <div
          className="form-group"
          style={{
            position: "relative",
            marginBottom: "20px",
            // display: "inline-block",
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Name*"
            value={name}
            required
            onChange={handleNameChange}
            style={{
              borderRadius: "20px",
            }}
          />

          {/* Top-right Image */}
          <img
            src="/assets/images/counterup/shape-02.png"
            alt="Shape"
            width={40}
            height={40}
            style={{
              position: "absolute",
              top: "-10px",
              right: "-20px",

              transform: "translateY(-20%)",
            }}
          />
        </div>
        <div
          style={{
            backgroundImage: "url('/assets/images/others/map-shape-3.png')",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        >
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email*"
              value={email}
              required
              onChange={handleEmailChange}
              style={{
                borderRadius: "20px",
              }}
            />
          </div>
          <div className="form-group">
            <input
              type="tel"
              name="phone"
              placeholder="Phone*"
              value={phone}
              required
              onChange={handlePhoneChange}
              style={{
                borderRadius: "20px",
              }}
            />
          </div>
          <div className="form-group">
            <div className="form-group">
              <input
                type="text"
                name="course"
                placeholder="Select course intrested in*"
                value={course}
                required
                onChange={(e) => setCourse(e.target.value)}
                style={{
                  borderRadius: "20px",
                }}
              />
            </div>
          </div>
        </div>
        <div className="form-group recaptcha-container">
          <ReCAPTCHA
            className="recaptcha"
            size="normal"
            sitekey="6LfouK8lAAAAALMzLcIqiuWiRkb28X9UOR-Rt8MV"
            onChange={handleRecaptchaChange}
          />
        </div>
        <button
          disabled={!email || !name || !course || !token || !phone}
          className="edu-btn submit-btn"
          type="submit"
          style={{ fontSize: "18px", padding: "2px 10px", width: "100%" }}
        >
          {isLoading ? "Submitting..." : "Submit"}
        </button>
        <p style={{ textAlign: "center", margin: "10px 0px" }}>
          Fill the form and Counselor will connect with you.
        </p>
      </form>

      <ToastContainer />
    </div>
  );
};

export default EnquiryForm;
