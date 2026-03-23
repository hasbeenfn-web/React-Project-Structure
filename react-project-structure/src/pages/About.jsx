import Modal from "@/components/Modal";
import useToggle from "@/hooks/useToggle";

function About() {
  const { open, toggle } = useToggle();

  return (
    <div>
      <h1>About</h1>
      <button onClick={toggle}>Open</button>

      <Modal isOpen={open} onClose={toggle}>
        <p>About Modal</p>
      </Modal>
    </div>
  );
}

export default About;