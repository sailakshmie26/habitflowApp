import habitFlowAPPIcon from "../assets/habitFlowAPPIcon.png";

const Footer = () => {
  return (
    <footer className="w-full text-center px-4 py-5 sm:py-6 bg-white border-t border-gray-200">
      <h5 className="flex items-center justify-center gap-2 font-bold text-gray-800">
        <img
          className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 hover:scale-110 transition"
          src={habitFlowAPPIcon}
          alt="HabitflowAPPIcon"
        />
        HABIT FLOW
      </h5>
      <p className="text-xs sm:text-sm text-gray-500 mt-2 leading-relaxed">
        © 2026 HabitFlow. Made with ❤️ for habit builders by Sailakshmie.
      </p>
    </footer>
  );
};

export default Footer;
