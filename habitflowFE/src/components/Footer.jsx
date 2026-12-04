import habitFlowAPPIcon from "../assets/habitFlowAPPIcon.png";

const Footer = () => {
  return (

  <footer className="text-center py-6 bg-white border-t border-gray-200">
    <h5 className="flex items-center justify-center gap-2 font-bold text-gray-800"
    >
      <img className="w-10 h-10 transform hover:scale-110 transition" 
      src={habitFlowAPPIcon} alt="HabitflowAPPIcon"/>
      HABIT FLOW
    </h5>
    <p className="text-sm text-gray-500 mt-2">© 2026 HabitFlow. Made with ❤️ for habit builders by Sailakshmie.</p>
  </footer>
);
};

export default Footer;