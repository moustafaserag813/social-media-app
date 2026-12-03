"use client";

import {Button, Modal} from "@heroui/react";
import CreatePostBarUI from "./CreatePostBarUI";
import CreatePost from "./CreatePost";

export function CreatePostModel() {
  return (
    <Modal >
      <Button variant="ghost" 


  className="w-full justify-start p-0 h-auto bg-transparent hover:bg-transparent outline-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 data-[focus-visible=true]:outline-none data-[focus-visible=true]:ring-0">
<CreatePostBarUI />

      </Button>
      <Modal.Backdrop variant="transparent" >
        <Modal.Container size="lg">
          <Modal.Dialog >
            <Modal.CloseTrigger />
            <Modal.Header>
             
              <Modal.Heading>Create Post</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <CreatePost></CreatePost>
            </Modal.Body>
            <Modal.Footer>
             
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}