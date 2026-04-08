import { useState } from "react"
import { Input } from "./Input"

interface Link{
    name: string,
    url: string,
}

export const EditPage = () =>{
    const [name, setName] = useState("Wanderley Safadão");
    const [links, setLinks] = useState<Link[]>([]);

    const handleAddLink = () => {
        setLinks([...links, {name: "", url: ""}]);
    };

    const handleLinkChange = (index: number, field: string, value: string) => {
        const updateLinks = [...links];

        updateLinks[index] = {
            ...updateLinks[index], 
            [field]: value,
        }

        setLinks(updateLinks);
    }

    return(
        <div>
            <div className="container mx-auto flex">
                <main className="w-8/12 bg-blue-800 p-4">
                <form className="space-y-4" onSubmit={(event) => {
                    event.preventDefault();
                }}>
                   <Input name="Nome" id="name" placeholder="Ex: Wanderley" value={name} onChange={(event) => {setName(event.target.value);}}/>
                    <Input 
                    name="GitHub" 
                    id="github" 
                    placeholder="Ex: Dylan-Marinss"
                    value={name}
                    onChange={(event) => {setName(event.target.value);}}/>

                    <div className="grid grid-cols-4 gap-4">
                    <Input name="LinkedIn" id="linkedin" placeholder="Ex: Dylan Marins"/>
                    <Input name="Instagram" id="instagram" placeholder="Ex: dylsant"/>
                    <Input name="TikTok" id="tiktok" placeholder="Ex: santwtf"/>
                    <Input name="Facebook" id="facebook" placeholder="Ex: Dylan-Marinss"/>
                    </div>

                    <div className="space-y-4">
                        {
                            links.map((link, index) => {
                                return(
                                    <div className="flex gap-4">
                                    <Input
                                    name={"Link" + (index + 1)}
                                    id={"link-"+ index}
                                    value={link.name}
                                    placeholder="Ex: Portóflio"
                                    onChange={(event) => {handleLinkChange(index, "name", event.target.value);
                                    }}
                                    />

                                    <Input 
                                    name={"URL do Link"}
                                    id={"link-url-" + index}
                                    value={link.url}
                                    placeholder="Ex: https//meusite.com"
                                    onChange={(event) => {handleLinkChange(index, "url", event.target.value);}}
                                    />

                                </div>
                                )
                            })
                        }
                        <button className="bg-white rounded cursor-pointer uppercase px-4 py-2 
                        hover:opacity-70 transition-opacity" onClick={handleAddLink}>Adicionar Link</button>
                    </div>
                </form>
                </main> 

                <aside className="w-4/12 bg-blue-200">
                    Seu nome: {name}
                </aside>
            </div>
        </div>
    )
};