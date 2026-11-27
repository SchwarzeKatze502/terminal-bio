import {
  Cmd,
  HeroContainer,
  Link,
  PreImg,
  PreName,
  PreNameMobile,
  PreWrapper,
  Seperator,
} from "../styles/Welcome.styled";
import { siteConfig } from "../../config";

const Welcome: React.FC = () => {
  return (
    <HeroContainer data-testid="welcome">
      <div className="info-section">
        <PreName>
          {String.raw`
   _____        __                                        __ __        __            
  / ___/ _____ / /_  _      __ ____ _ _____ ____  ____ _ / //_/____ _ / /_ ____  ___ 
  \__ \ / ___// __ \| | /| / // __ \`// ___//_  / / __ \`// ,<  / __ \`// __//_  / / _ \
 ___/ // /__ / / / /| |/ |/ // /_/ // /     / /_/ /_/ // /| |/ /_/ // /_   / /_/  __/
/____/ \___//_/ /_/ |__/|__/ \__,_//_/     /___/\__,_//_/ |_|\__,_/ \__/  /___/\___/ 
          `}
        </PreName>
        <PreWrapper>
          <PreNameMobile>
            {String.raw`
  ___      _                                 _  __       _            
 / __| __ | |_ __ __ __ __ _  _ _  ___ __ _ | |/ / __ _ | |_  ___ ___ 
 \__ \/ _|| ' \\ V  V // _\` || '_||_ // _\` || ' < / _\` ||  _||_ // -_)
 |___/\__||_||_|\_/\_/ \__,_||_|  /__|\__,_||_|\_\\__,_| \__|/__|\___|                                                                      
          `}
          </PreNameMobile>
        </PreWrapper>
        <div>Welcome to {siteConfig.ownerName}' homepage.</div>

        <Seperator>----</Seperator>

        <div>
          This project is a fork of{" "}
          <Link
            href={siteConfig.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub repo
          </Link>
          . The source code can be found in this project's{" "}
          <Link
            href={siteConfig.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub repo
          </Link>
          .
        </div>

        <Seperator>----</Seperator>

        <div>
          For a list of available commands, type `<Cmd>help</Cmd>`.
        </div>
      </div>
      <div className="illu-section">
        <PreImg>
          {String.raw`
                     @@
                    @. .@
                   @  @.@
                  @   ...@
                 @    ....
                @   ....@@@
               @ ....@.@@@@@     @@@@@@
               @ ..@.@..@@.@...@.......@@@
              @ .....@.......@@@..........@@@
              ...@.@...............@.........@
             @ .@...................@@........@
             @@......................@@........@
             ...@@@@@................@@@@.....@
           @..@    @.@@................@@@....@
         ....@     @@..@.........@@@@@@...@@@. @
        ......     ....@@......@.       @..@@@
       .... ..@        @......@ @...@   @...@
      @.........@ @@.@........@    ....   @..@
      ........................@     @    @...@
       @........................@. .  .@.....@
         @............@......................@
           @...........     .................@
             @@.......      ..................
             @@@@@@....   ...............@@@
           .@@@@@@@@@@@@@@@......@@@@@
         `}
        </PreImg>
      </div>
    </HeroContainer>
  );
};

export default Welcome;
