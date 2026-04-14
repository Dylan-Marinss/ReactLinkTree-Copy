import { useState } from "react";
import { Input } from "./Input";
import { SocialMediaLink } from "./Header/SocialMediaLink";
import { FaLinkedin } from "react-icons/fa";
import {
  SiGithub,
  SiInstagram,
  SiTiktok,
  SiFacebook,
} from "react-icons/si";

interface Link {
  name: string;
  url: string;
}

export const EditPage = () => {
  const [name, setName] = useState("");
  const [links, setLinks] = useState<Link[]>([]);

  const [github, setGitHub] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [instagram, setInstagram] = useState("");
  const [tiktok, setTiktok] = useState("");
  const [facebook, setFacebook] = useState("");

  const handleAddLink = () => {
    setLinks([...links, { name: "", url: "" }]);
  };

  const handleLinkChange = (index: number, field: string, value: string) => {
    const updatedLinks = [...links];

    updatedLinks[index] = {
      ...updatedLinks[index],
      [field]: value,
    };

    setLinks(updatedLinks);
  };

  return (
    <div>
      <div className="container mx-auto flex">
        {/* FORM */}
        <main className="w-8/12 p-4">
          <form
            className="space-y-4"
            onSubmit={(event) => event.preventDefault()}
          >
            <Input
              name="Nome"
              id="name"
              placeholder="Ex: Wanderley"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <Input
              name="GitHub"
              id="github"
              placeholder="Ex: Dylan-Marinss"
              value={github}
              onChange={(e) => setGitHub(e.target.value)}
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Input
                name="LinkedIn"
                id="linkedin"
                placeholder="Ex: Dylan Marins"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
              />

              <Input
                name="Instagram"
                id="instagram"
                placeholder="Ex: dylsant"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
              />

              <Input
                name="TikTok"
                id="tiktok"
                placeholder="Ex: santwtf"
                value={tiktok}
                onChange={(e) => setTiktok(e.target.value)}
              />

              <Input
                name="Facebook"
                id="facebook"
                placeholder="Ex: Dylan-Marinss"
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
              />
            </div>

            <div className="space-y-4">
              {links.map((link, index) => (
                <div key={index} className="flex gap-4">
                  <Input
                    name={"Link " + (index + 1)}
                    id={"link-" + index}
                    value={link.name}
                    placeholder="Ex: Portfólio"
                    onChange={(e) =>
                      handleLinkChange(index, "name", e.target.value)
                    }
                  />

                  <Input
                    name="URL do Link"
                    id={"link-url-" + index}
                    value={link.url}
                    placeholder="Ex: https://meusite.com"
                    onChange={(e) =>
                      handleLinkChange(index, "url", e.target.value)
                    }
                  />
                </div>
              ))}

              <button
                type="button"
                className="bg-white rounded cursor-pointer uppercase px-4 py-2 hover:opacity-70 transition-opacity"
                onClick={handleAddLink}
              >
                Adicionar Link
              </button>
            </div>
          </form>
        </main>

      
        <aside className="w-4/12 p-4">
          <div className="rounded border-8 p-4 max-w-lg mx-auto">
            <div className="flex flex-col gap-2 items-center">
              <span className="block w-14 h-14 rounded-full bg-blue-200"></span>
              <h1 className="font-bold">{name}</h1>
            </div>

            <ul className="flex gap-2 items-center justify-center">
              {github && (
                <li>
                  <SocialMediaLink link={"https://github.com/" + github}>
                    <SiGithub size={18} />
                  </SocialMediaLink>
                </li>
              )}

              {linkedin && (
                <li>
                  <SocialMediaLink
                    link={"https://linkedin.com/in/" + linkedin}
                  >
                    <FaLinkedin size={18} />
                  </SocialMediaLink>
                </li>
              )}

              {instagram && (
                <li>
                  <SocialMediaLink
                    link={"https://instagram.com/" + instagram}
                  >
                    <SiInstagram size={18} />
                  </SocialMediaLink>
                </li>
              )}

              {tiktok && (
                <li>
                  <SocialMediaLink
                    link={"https://tiktok.com/@" + tiktok}
                  >
                    <SiTiktok size={18} />
                  </SocialMediaLink>
                </li>
              )}

              {facebook && (
                <li>
                  <SocialMediaLink
                    link={"https://facebook.com/" + facebook}
                  >
                    <SiFacebook size={18} />
                  </SocialMediaLink>
                </li>
              )}
            </ul>

            <div className="mt-4 flex flex-col gap-2">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  className="bg-gray-100 text-center p-2 rounded hover:bg-gray-300"
                >
                  {link.name || "Novo Link"}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};