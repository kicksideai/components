# Forms Public

This optional adapter mounts only the hosted forms and their assets. Bind kickside.forms.public:public_server to the dedicated HTTP service and kickside.forms.public:public_router to its rate-limited /f router. Set kickside.forms:public_origin on Forms to the externally visible HTTPS origin. See the Forms installation example. Do not bind this adapter to a workspace router.
