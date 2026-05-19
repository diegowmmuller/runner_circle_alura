export const ErrorMessage = ({ error }) => {
	return (
		<div className="flex justify-center items-center py-8">
			<div className="text-red-500">Erro ao carregar treinos: {error}</div>
		</div>
	);
};
