export let globalSetFormOpen = null;

export const registerGlobalFormSetter = (setterFn) => {
  globalSetFormOpen = setterFn;
};



export const openGlobalEnquiryForm = () => {
  if (globalSetFormOpen) {
    globalSetFormOpen(true);
  }
};