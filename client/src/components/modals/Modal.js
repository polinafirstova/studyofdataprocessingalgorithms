
import Modal from 'react-modal';

Modal.setAppElement('#root');

export default function CustomModal({ active, setActive, children }) {
    const customStyles = {
        content: {
            top: '50%',
            left: '50%',
            right: 'auto',
            bottom: 'auto',
            marginRight: '-50%',
            transform: 'translate(-50%, -50%)',
            border: '1px solid black',
            background: '#fff',
            padding: '32px',
            borderRadius: '12px',
            outline: 'none',
            transition: 'all 0.3s ease-in-out',
            opacity: active ? 1 : 0,
            pointerEvents: active ? 'auto' : 'none',
            scale: active ? '1' : '0.5',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '32px'
        },
        overlay: {
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 40,
            transition: 'all 0.3s ease-in-out',
            opacity: active ? 1 : 0,
            pointerEvents: active ? 'auto' : 'none'
        }
    };
    return (
        <Modal
            isOpen={active}
            onRequestClose={() => setActive(false)}
            style={customStyles}
            contentLabel="Example Modal"
        >
            {children}
        </Modal>
    );
}