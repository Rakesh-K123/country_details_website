export const Contact = () => {
    const handleFormSubmit = (FormData) => {
        console.log(FormData.entries);
        const formInputData = Object.fromEntries(FormData.entries());
        console.log(formInputData);
    };
    return (
        <section className="Section-contact">
<h2 className="section-contact">Contact Us</h2>
<div className="contact-wrapper container">
<form action={handleFormSubmit}>
    <input type="text" className="form-control" required autoComplete="false" placeholder="Enter your name" name="username"/>

     <input type="email" className="form-control" required autoComplete="false" placeholder="Enter your email" name="email"/>

     <textarea name="message" className="form-control" rows="10" placeholder="Enter your message"  name="message" autoComplete="false" required ></textarea>

    <button type="submit" value="send">Send</button>
  
</form>
  </div> 
        </section>
    )
};