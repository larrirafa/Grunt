module.exports = function (grunt) {

  // 1. Configuração das tarefas
  grunt.initConfig({

    // Lê informações do package.json
    pkg: grunt.file.readJSON('package.json'),

    // -------------------------------------------------------
    // Tarefa: Compilação de LESS → CSS
    // Plugin: grunt-contrib-less
    // -------------------------------------------------------
    less: {
      desenvolvimento: {
        options: {
          compress: false,       // CSS legível para desenvolvimento
          yuicompress: false,
          optimization: 2
        },
        files: {
          'dist/css/estilos.css': 'src/less/estilos.less'
        }
      },
      producao: {
        options: {
          compress: true,        // CSS minificado para produção
          yuicompress: true,
          optimization: 2
        },
        files: {
          'dist/css/estilos.min.css': 'src/less/estilos.less'
        }
      }
    },

    // -------------------------------------------------------
    // Tarefa: Compressão (minificação) de JavaScript
    // Plugin: grunt-contrib-uglify
    // -------------------------------------------------------
    uglify: {
      options: {
        banner: '/*! <%= pkg.name %> v<%= pkg.version %> | ' +
                'Compilado em: <%= grunt.template.today("dd/mm/yyyy HH:MM:ss") %> */\n',
        mangle: true,           // Renomeia variáveis locais
        compress: {
          drop_console: false,  // Mantém console.log (altere para true em produção)
          dead_code: true       // Remove código morto
        }
      },
      producao: {
        files: {
          'dist/js/app.min.js': ['src/js/app.js']
        }
      }
    },

    // -------------------------------------------------------
    // Tarefa: Observar alterações nos arquivos (Watch)
    // Plugin: grunt-contrib-watch (opcional, não incluído)
    // -------------------------------------------------------
    // watch: {
    //   less: {
    //     files: ['src/less/**/*.less'],
    //     tasks: ['less:desenvolvimento']
    //   },
    //   js: {
    //     files: ['src/js/**/*.js'],
    //     tasks: ['uglify']
    //   }
    // }

  });

  // 2. Carregamento dos plugins
  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-uglify');

  // 3. Registro das tarefas customizadas

  // Tarefa: compilar LESS (desenvolvimento + produção)
  grunt.registerTask('compilar-less', ['less:desenvolvimento', 'less:producao']);

  // Tarefa: comprimir JavaScript
  grunt.registerTask('comprimir-js', ['uglify:producao']);

  // Tarefa padrão: executa tudo
  grunt.registerTask('default', ['less', 'uglify']);

};
