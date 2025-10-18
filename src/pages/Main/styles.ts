import styled from "@emotion/styled";
import colors from "../../styles/color";

export const MainContainer = styled.div`
  width: 100vw;
  position: relative;
  max-width: 100vw;
  display: flex;
  z-index: -1;
  justify-content: center;
  background-color: ${colors.primary01};
  height: 100vh;
`;

export const BackgroundContainer = styled.div`
  width: 100vw;
  max-width: 100vw;
  overflow: hidden;
`;
export const TextContainer = styled.div`
  margin: auto;
  position: absolute;
  top: 80px;
  width: 600px;
  background: ${colors.white};
  z-index: 10;
  display: flex;
  flex-direction: column;
  padding: 40px;
  gap: 24px;
  border-radius: 16px;
`;

export const InnerTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;
export const TopContainer = styled.div`
  display: flex;
  gap: 24px;
  align-items: center;
`;

export const Heading = styled.h1`
  font-size: 56px;
  line-height: 66px;
  font-weight: bold;
  color: ${colors.secondary01};
  letter-spacing: 0%;
`;

export const Container = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const Question = styled.h1`
  font-size: 18px;
  line-height: 21px;
  font-weight: bold;
  color: ${colors.secondary01};
`;

export const Text = styled.p`
  font-size: 16px;
  line-height: 24px;
  font-weight: 300;
  color: ${colors.secondary03};
`;

export const Line = styled.hr`
  background-color: ${colors.secondary04};
  height: 1px;
`;
