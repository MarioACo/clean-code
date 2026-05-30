(()=>{

    //* Aplicar el principio de responsabilidad única
    //* Priorizar la composición frente a la herencia

    type HtmlType = 'input'|'select'|'textarea'|'radio';
   
    class HtmlElement {
        constructor(
            public id: string,
            public type: HtmlType,
        ) {
            this.id = id;
            this.type = type;
        }
    }

    class InputAttributes {
        constructor(
            public value: string,
            public placeholder: string,
        ) {
            this.value = value;
            this.placeholder = placeholder;
        }
    }

    class InputEvents {

        setFocus() {};
        getValue() {};
        isActive() {};
        removeValue() {};
    }

    

    class InputElement 
    {
        public htmlElement: HtmlElement;
        public inputAttributes: InputAttributes
        public inputEvents: InputEvents;

        constructor(id: string, placeholder: string, value: string, type: HtmlType = 'input')
        {
            this.htmlElement = new HtmlElement(id, type);
            this.inputAttributes = new InputAttributes(value, placeholder);
            this.inputEvents = new InputEvents();
        }
    }


    //? Idea para la nueva clase InputElement

    const nameField = new InputElement('txtName', 'Enter first name', 'Fernando');

    console.log({ nameField });

})()