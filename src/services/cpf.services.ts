export const getCpfService = async (cpf: string, token: string) => {
  const response = await fetch(`https://api.cpfhub.io/cpf/${cpf}`, {
    method: "GET",
    headers: {
      "x-api-key": token,
      Accept: "application/json",
    },
  });

  const data = await response.json();
  return data;
};
