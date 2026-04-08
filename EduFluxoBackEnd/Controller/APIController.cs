[ApiController]
[Route("api/[controller]")]
public class APIController : ControllerBase
{
    [HttpPost]
    public IActionResult Cadastro([FromBody] CadastroRequest request)
    {
        var conexao = "Server=localhost;Database=EduFluxo;User=root";

        var SQL = new MySqlConnection(new Version(10, 4, 27));

        
        return Ok();
    }
}