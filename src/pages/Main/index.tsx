import {
  Container,
  Heading,
  InnerTextContainer,
  MainContainer,
  Question,
  TextContainer,
  Text,
  TopContainer,
  BackgroundContainer,
  Line,
} from "./styles";
import Background from "../../assets/icons/background-pattern-desktop.svg";
import Logo from "../../assets/icons/icon-star.svg";
import Minus from "../../assets/icons/icon-minus.svg";
import Plus from "../../assets/icons/icon-plus.svg";

const Main = () => {
  return (
    <MainContainer>
      <BackgroundContainer>
        <Background />
      </BackgroundContainer>
      <TextContainer>
        <TopContainer>
          <Logo />
          <Heading>FAQS</Heading>
        </TopContainer>
        <InnerTextContainer>
          <Container>
            <Question>
              What is Frontend Mentor, and how will it help me
            </Question>
            <Minus />
          </Container>
          <Text>
            Frontend Mentor offers realistic coding challenges to help
            developers improve their frontend coding skills with projects in
            HTML, CSS, and JavaScript. It’s suitable for all levels and ideal
            for portfolio building.
          </Text>
          <Line />
          <Container>
            <Question>Is Frontend Mentor free?</Question> <Plus />
          </Container>{" "}
          <Line />
          <Container>
            <Question>
              Can I use Frontend Mentor projects in my portfolio?
            </Question>{" "}
            <Plus />
          </Container>{" "}
          <Line />
          <Container>
            <Question>How can I get help if I'm stuck on a challenge?</Question>{" "}
            <Plus />
          </Container>{" "}
        </InnerTextContainer>
      </TextContainer>
    </MainContainer>
  );
};

export default Main;
