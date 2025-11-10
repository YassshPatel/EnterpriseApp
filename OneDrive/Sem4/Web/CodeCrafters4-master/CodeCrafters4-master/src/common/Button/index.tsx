import Loading from "../Loading";

interface ButtonProps {
  title?: any;
  disable?: boolean;
  loading?: boolean;
  onClick?: () => void;
  custclass?: any;
}

interface GetStartedProps {
  title: string;
  bgcolor: string;
  disable: boolean;
  loading: boolean;
  onClick: () => void;
}

interface FaqButtonProps {
  title: string;
  index: number;
  loading: boolean;
  handleClick: (ind: number) => void;
}

export const NavButton: React.FunctionComponent<ButtonProps> = ({
  title,
  disable,
  onClick,
  loading,
}): JSX.Element => {
  return (
    <button
      onClick={onClick}
      disabled={disable}
      type="button"
      className={` ${
        loading && "pointer-events-none"
      } bg-dark text-light rounded-l-full rounded-r-full py-3 px-[1.84375rem] text-[15px] uppercase`}
    >
      {loading ? <Loading /> : title}
    </button>
  );
};

export const MainButton: React.FunctionComponent<ButtonProps> = ({
  title,
  disable,
  onClick,
  loading,
  custclass,
}): JSX.Element => {
  return (
    <button
      onClick={onClick}
      disabled={disable}
      type="button"
      className={` ${
        loading && "pointer-events-none"
      } bg-gradient-to-r from-[#268B6B] to-[#68C87B]  transition-all font-nunito hover:shadow-lg font-bold rounded-xl text-18px shadow-md my-button ${custclass}`}
    >
      <div className="flare"></div>
      {loading ? <Loading /> : title}
    </button>
    // <button className="my-button">
    //     <div className="flare"></div>
    //     Hover Me
    // </button>
  );
};

export const LightButton: React.FunctionComponent<ButtonProps> = ({
  title,
  disable,
  onClick,
  loading,
}): JSX.Element => {
  return (
    <button
      onClick={onClick}
      disabled={disable}
      type="button"
      className={` ${
        loading && "pointer-events-none"
      } bg-gradient-to-r from-dark-secondary to-[#444444]  transition-all font-nunito hover:shadow-lg font-bold rounded-xl text-18px shadow-md my-lightbutton flex items-center gap-2`}
    >
      <div className="flare"></div>
      {loading ? <Loading /> : title}
    </button>
  );
};

export const FormButton: React.FunctionComponent<ButtonProps> = ({
  title,
  disable,
  onClick,
  loading,
}): JSX.Element => {
  return (
    <button
      onClick={onClick}
      disabled={disable}
      type="button"
      className={` ${
        loading && "pointer-events-none"
      } w-full bg-dark text-white font-bold leading-[26px] rounded-l-full rounded-r-full py-4 px-[1.84375rem] text-xs md:text-[15px] uppercase`}
    >
      {loading ? <Loading /> : title}
    </button>
  );
};

export const FaqButton: React.FunctionComponent<FaqButtonProps> = ({
  title,
  index,
  handleClick,
  loading,
}): JSX.Element => {
  return (
    <div
      className="flex justify-self-end ml-4"
    >
      {loading ? <Loading /> : <img src={title} alt="" />}
    </div>
  );
};

export const GetStartedButton: React.FunctionComponent<GetStartedProps> = ({
  title,
  bgcolor,
  disable,
  onClick,
  loading,
}): JSX.Element => {
  return (
    <button
      onClick={onClick}
      disabled={disable}
      type="button"
      className={` ${
        loading && "pointer-events-none"
      } bg-[${bgcolor}] text-white leading-7 rounded-l-full rounded-r-full py-2 md:py-4 px-[44px] text-[15px] md:text-lg uppercase`}
    >
      {loading ? <Loading /> : title}
    </button>
  );
};

export const ExploreButton: React.FunctionComponent<GetStartedProps> = ({
  title,
  bgcolor,
  disable,
  onClick,
  loading,
}): JSX.Element => {
  return (
    <button
      onClick={onClick}
      disabled={disable}
      type="button"
      className={` ${
        loading && "pointer-events-none"
      } bg-[${bgcolor}] leading-[26px] font-poppins font-medium py-1 px-8 rounded-full text-white uppercase`}
    >
      {loading ? <Loading /> : title}
    </button>
  );
}
