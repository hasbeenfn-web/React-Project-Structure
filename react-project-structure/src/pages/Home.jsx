import Modal from "@/components/Modal";
import useToggle from "@/hooks/useToggle";
import { APP_NAME } from "@/utils/constants";
import { capitalize } from "@/utils/helpers";

function Home() {
  const { open, toggle } = useToggle();

  return (
    <div>
      <h1>{capitalize(APP_NAME)} - Home</h1>
      <button onClick={toggle}>Open</button>

      <Modal isOpen={open} onClose={toggle}>
        <p>Home Modal</p>
      </Modal>
    </div>
  );
}

export default Home;