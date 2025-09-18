import { Flex } from "@chakra-ui/react"
import { useContext } from "react"
import { slackContext } from "../../../context/SlackProvider"
import { authContext } from "../../../context/AuthProvider"
import MessageTag from "../../../components/MessageTag"

export default (props) => {
    const { auth } = useContext(authContext);
    const { current, fileList } = useContext(slackContext);

    const isDM = (file) => {
        if (file.receivers.includes(auth._id) && file.receivers.includes(current.receiver._id)) return true;
        return false;
    }
    const isCM = (file) => {
        let str = JSON.stringify(file);
        if (file.channel != current.channel._id) return false;
        if (!str.includes(auth._id)) return false;
        return true;
    }
    
    return (
        <Flex flexDirection={'column'} w={'full'} h={'full'} gap={4} >
            {
                 fileList?.map((files, key) => {
                    if (current.isDM) if (isDM(files))
                        return <MessageTag key={key} flag={'file'} />
                })
            }{
                fileList?.map((files, key) => {
                    if (!current.isDM) if (isCM(files))
                        return <MessageTag key={key} flag={'file'} files={files} />
                })
            }
        </Flex> 
    )
}