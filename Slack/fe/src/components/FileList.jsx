import { Box, Flex, Text } from "@chakra-ui/react"

export default (props) => {
    let files = props.files;
    const delFile = (del) => {
        let tmp = files.filter(file => file != del);
        props.setFiles(tmp);
    }
    return (
        <Flex w={'full'} gap={4} px={2} flexWrap={'wrap'}>
            {
                files.length != 0 && files.map((file, key) => {
                    return <Box bg={'#ffff'} gap={2} px={1} key={key} display={'flex'} justifyContent={'space-between'} alignItems={'center'} border={'1px solid #00ffd0ff'} rounded={4}>
                        <Text>{file.name}</Text>
                        <Box fontSize={22} onClick={()=>delFile(file)} _hover={{ cursor: 'pointer' }} >&times;</Box>
                    </Box>
                })
            }
        </Flex>
    )
}