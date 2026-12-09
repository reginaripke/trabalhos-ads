package com.example.myapplication;

import android.os.Bundle;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.EditText;
import android.widget.ListView;
import android.widget.Toast;

import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import java.util.ArrayList;

public class MainActivity extends AppCompatActivity {

    private EditText editNome, editPreco;
    private Button btnSalvar;
    private ListView listProdutos;
    private ProdutoDbHelper dbHelper;
    private ArrayAdapter<String> adapter;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_main);

        final int margem = (int) (16 * getResources().getDisplayMetrics().density);
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(systemBars.left + margem, systemBars.top + margem,
                    systemBars.right + margem, systemBars.bottom + margem);
            return insets;
        });

        editNome = findViewById(R.id.editNome);
        editPreco = findViewById(R.id.editPreco);
        btnSalvar = findViewById(R.id.btnSalvar);
        listProdutos = findViewById(R.id.listProdutos);

        dbHelper = new ProdutoDbHelper(this);
        adapter = new ArrayAdapter<>(this,
                android.R.layout.simple_list_item_1, new ArrayList<String>());
        listProdutos.setAdapter(adapter);

        atualizarLista();
        btnSalvar.setOnClickListener(v -> salvarProduto());
    }

    private void salvarProduto() {
        String nome = editNome.getText().toString().trim();
        String precoStr = editPreco.getText().toString().trim();

        // Regra 1: nome obrigatório, mínimo de 3 caracteres
        if (nome.length() < 3) {
            Toast.makeText(this, "Nome inválido. Mínimo de 3 caracteres.",
                    Toast.LENGTH_SHORT).show();
            return;
        }

        // Regra 2: preço obrigatório, numérico e maior que zero
        if (precoStr.isEmpty()) {
            Toast.makeText(this, "Preço inválido. Informe um valor maior que zero.",
                    Toast.LENGTH_SHORT).show();
            return;
        }

        double preco;
        try {
            preco = Double.parseDouble(precoStr.replace(",", "."));
            if (preco <= 0) {
                Toast.makeText(this, "Preço inválido. Informe um valor maior que zero.",
                        Toast.LENGTH_SHORT).show();
                return;
            }
        } catch (NumberFormatException e) {
            Toast.makeText(this, "Preço inválido. Digite um número.",
                    Toast.LENGTH_SHORT).show();
            return;
        }

        boolean sucesso = dbHelper.inserirProduto(nome, preco);
        if (sucesso) {
            Toast.makeText(this, "Produto salvo com sucesso!",
                    Toast.LENGTH_SHORT).show();
            editNome.setText("");
            editPreco.setText("");
            atualizarLista();
        } else {
            Toast.makeText(this, "Erro ao salvar produto.",
                    Toast.LENGTH_SHORT).show();
        }
    }

    private void atualizarLista() {
        adapter.clear();
        adapter.addAll(dbHelper.listarProdutos());
        adapter.notifyDataSetChanged();
    }
}
