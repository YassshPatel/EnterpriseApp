import Link from "next/link";
import React, { Children } from "react";

interface TitleProps {
  title: string;
}
interface HomeTitleProps {
  title: string;
  blueTitle?: string;
}

interface SubTitleProps {
  title: string;
  extraClass?: any;
}

interface SubTitleFoot {
  title: string;
  link: string;
  linkTitle: string;
}

interface ParaAnsFaq {
  title: string;
  show: boolean;
}

interface H7Titles {
  title: string;
  color: string;
}

interface H7Foot {
  title: string;
  color: string;
  weight: string
}

interface H7FootLink {
  title: string;
  color: string;
  weight: string;
  link: string;
}

interface linksList {
  title: string,
  link: string
}

interface TermsTitle{
  title: string;
  weight: string;
  lineheight: string;
}

interface TermsPara{
  title?: string;
  size?: string;
  weight?: string;
  lineheight?: string;
  style?: string;
  Custcss?: any;
}


export const H1Title: React.FunctionComponent<TitleProps> = ({
  title,
}): JSX.Element => {
  return (
    <h1 className="font-epilogue md:text-[48px] text-3xl leading-[64px] font-bold md:min-w-[555px] max-w-auto">
      {title}
    </h1>
  );
};

export const Para: React.FunctionComponent<SubTitleProps> = ({
  title,
}): JSX.Element => {
  return (
    <div className="font-epilogue font-light md:text-lg text-sm md:leading-8 text-center text-[#636972] md:pt-4">
      {title}
    </div>
  );
};

export const ParaFoot: React.FunctionComponent<SubTitleFoot> = ({
  title,
  link,
  linkTitle,
}): JSX.Element => {
  return (
    <div className="font-nunito font-light md:text-lg text-sm md:leading-8 text-center md:pt-4">
      {title} &nbsp;
      <Link
        className="text-primary underline decoration-primary font-normal"
        href={link}
      >
        {linkTitle}
      </Link>
    </div>
  );
};

export const ParaFaq: React.FunctionComponent<SubTitleProps> = ({
  title,
}): JSX.Element => {
  return (
    <div className="font-epilogue font-light md:text-xl text-sm md:leading-8 text-[#072541] justify-self-start">
      {title}
    </div>
  );
};

export const ParaAns: React.FunctionComponent<ParaAnsFaq> = ({
  title,
  show,
}): JSX.Element => {
  return (
    <div
      className={`${
        show ? "" : "hidden"
      } font-epilogue font-light md:text-normal text-sm md:leading-8 text-[#67676F] mt-4 justify-self-start`}
    >
      {title}
    </div>
  );
};

export const H2Title: React.FunctionComponent<SubTitleProps> = ({
  extraClass,
  title,
}): JSX.Element => {
  return (
    <div className={`font-syne font-bold text-[32px] md:text-[40px] md:leading-[64px] leading-[48px] ${extraClass}`}>
      {title}
    </div>
  );
};

export const H4Title: React.FunctionComponent<SubTitleProps> = ({
  title,
}): JSX.Element => {
  return (
    <div className="font-epilogue md:text-2xl text-sm leading-6 md:leading-8 text-white">
      {title}
    </div>
  );
};

export const H5Title: React.FunctionComponent<SubTitleProps> = ({
  title,
}): JSX.Element => {
  return (
    <div className="font-epilogue font-bold md:text-2xl text-xl md:leading-7 text-[#072541]">
      {title}
    </div>
  );
};

export const H6Title: React.FunctionComponent<SubTitleProps> = ({
  title,
}): JSX.Element => {
  return (
    <div className="font-epilogue font-light md:text-lg max-lg:text-center text-sm md:leading-8 text-[#385066] pt-8">
      {title}
    </div>
  );
};

export const H7Title: React.FunctionComponent<H7Titles> = ({
  title,
  color,
}): JSX.Element => {
  return (
    <div
      className={`font-epilogue font-light text-sm md:leading-8 pt-16 max-lg:text-center text-[${color}]`}
    >
      {title}
    </div>
  );
};

export const H6List: React.FunctionComponent<linksList> = ({
  title,
  link,
}): JSX.Element => {
  return (
    <li className="font-epilogue font-light md:text-lg text-sm leading-6 md:leading-8 text-[#385066] pt-1">
      <Link href={link}>{title}</Link>
    </li>
  );
};

export const H7Footer: React.FunctionComponent<H7Foot> = ({
  title,
  color,
  weight
}): JSX.Element => {
  return (
    <div
      className={`font-epilogue font-${weight} text-xs md:text-sm md:leading-6 text-[${color}]`}
    >
      {title}
    </div>
  );
};

export const H7FooterLinks: React.FunctionComponent<H7FootLink> = ({
  title,
  color,
  weight,
  link
}): JSX.Element => {
  return (
    <div
      className={`font-epilogue font-${weight} text-xs md:text-sm md:leading-6 text-[${color}]`}
    >
      <Link href={link}>{title}</Link>
    </div>
  );
};

export const TnCTH1: React.FunctionComponent<TermsTitle> = ({
  title,
  weight,
  lineheight
}): JSX.Element => {
  return (
    <div
      className={`font-epilogue font-${weight} text-4xl md:text-5xl md:leading-[48px] text-[#072541]`}
    >
      {title}
    </div>
  );
};

export const TnCTitle: React.FunctionComponent<TermsTitle> = ({
  title,
  weight,
  lineheight
}): JSX.Element => {
  return (
    <div
      className={`font-epilogue font-${weight} text-2xl md:text-4xl md:leading-[40px] text-[#072541]`}
    >
      {title}
    </div>
  );
};

export const TnCSubTitle: React.FunctionComponent<TermsTitle> = ({
  title,
  weight,
  lineheight
}): JSX.Element => {
  return (
    <div
      className={`font-epilogue font-${weight} text-lg md:text-2xl md:leading-${lineheight} text-[#072541]`}
    >
      {title}
    </div>
  );
};

export const TnCPara: React.FunctionComponent<TermsPara> = ({
  title,
  size,
  weight,
  lineheight,
  style
}): JSX.Element => {
  return (
    <div
      className={`font-nunito font-light text-sm md:text-[20px] md:leading-${lineheight} ${style}`}
    >
      {title}
    </div>
  );
};

export const ParaSecondary: React.FunctionComponent<TermsPara> = ({
  title,
  size,
  weight,
  lineheight,
  style,
  Custcss
}): JSX.Element => {
  return (
    <div
      className={`font-nunito font-light text-[14px] md:text-[18px]
      ${Custcss}`}
    >
      {title}
    </div>
  );
};

export const BlogCardTitle: React.FunctionComponent<TitleProps> = ({
  title
}): JSX.Element => {
  return (
    <div
      className={"font-epilogue text-left text-[24px] text-dark font-bold leading-6 pt-6"}
    >
      {title}
    </div>
  );
};

export const BlogCardPara: React.FunctionComponent<TitleProps> = ({
  title
}): JSX.Element => {
  return (
    <div
      className={"font-epilogue text-xs md:text-sm text-[#385066] font-normal leading-6 pt-4"}
    >
      {title}
    </div>
  );
};

export const BlogPageDesc: React.FunctionComponent<TitleProps> = ({
  title
}): JSX.Element => {
  return (
    <div className="font-epilogue md:text-lg text-[#385066] font-normal leading-7">
      {title}
    </div>
  );
}

export const HomeTitle: React.FunctionComponent<HomeTitleProps> = ({
  title,
  blueTitle
}): JSX.Element => {
  return (
    <h1 className="font-syne font-bold text-lighter
    text-[28px] sm:text-[32px] md:text-32px lg:text-[40px] xl:text-48px text-center">
      {title} <span className="text-light">{blueTitle}</span>
    </h1>
  );
};

export const HomeSecondaryTitle: React.FunctionComponent<HomeTitleProps> = ({
  title,
  blueTitle
}): JSX.Element => {
  return (
    <h2 className="font-syne font-bold text-lighter
    text-[28px] sm:text-[32px] md:text-32px lg:text-[40px] xl:text-48px text-center">
      {title} <span className="text-light">{blueTitle}</span>
    </h2>
  );
};

export const SecondaryTitle: React.FunctionComponent<HomeTitleProps> = ({
  title,
  blueTitle
}): JSX.Element => {
  return (
    <h3 className="font-syne font-bold text-lightt
    text-[24px] sm:text-[32px] md:text-[28px] lg:text-[32px] xl:text-32px">
      {title} <span className="text-light">{blueTitle}</span>
    </h3>
  );
};


export const HomeSubTitle: React.FunctionComponent<TitleProps> = ({
  title
}): JSX.Element => {
  return (
    <div className="font-epilogue text-[40px] text-[#072541] leading-[56px] font-bold">{title}</div>
  );
}

export const ScheduleSubHead: React.FunctionComponent<TitleProps> = ({
  title
}): JSX.Element => {
  return (
    <div className="text-lg text-[#072541] leading-8 font-medium">{title}</div>
  );
}
