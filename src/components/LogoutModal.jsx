import { useNavigate } from 'react-router-dom';
import Button from './Button';
import { Icons } from './Icons';

const LogoutModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleLogout = () => {
    // Clear any auth state here
    localStorage.removeItem('authToken');
    sessionStorage.clear();
    onClose();
    navigate('/login');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
        <div
          className="fixed inset-0 transition-opacity bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <div className="relative inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-xl animate-scale-in">
          <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-red-100 rounded-full">
            <Icons.Logout />
          </div>
          
          <h3 className="text-xl font-semibold text-center text-text-primary mb-2">
            Confirm Logout
          </h3>
          
          <p className="text-center text-text-secondary mb-6">
            Are you sure you want to logout? You'll need to sign in again to access your account.
          </p>
          
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              className="flex-1"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
